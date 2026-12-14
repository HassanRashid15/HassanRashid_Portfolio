import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { createServer as createHttpServer } from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nextCli = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');
const host = '127.0.0.1';
const providerRequests = [];
const providerServer = createHttpServer((request, response) => {
  if (request.method === 'GET' && request.url === '/__test/requests') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify(providerRequests));
    return;
  }

  const chunks = [];
  request.on('data', (chunk) => chunks.push(chunk));
  request.on('end', () => {
    try {
      providerRequests.push(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    } catch {
      providerRequests.push({ parseError: true });
    }
    response.writeHead(503, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ message: 'private provider diagnostic for automated test' }));
  });
});

async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, resolve);
  });
  return server.address().port;
}

async function findPort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, resolve);
  });
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

function run(command, args, options = {}) {
  return spawn(command, args, { cwd: projectRoot, stdio: 'inherit', ...options });
}

async function waitForServer(url, serverProcess, getServerOutput) {
  const deadline = Date.now() + 120_000;
  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(
        `Next.js exited before becoming ready (code ${serverProcess.exitCode}).\n${getServerOutput()}`,
      );
    }
    try {
      const response = await fetch(url);
      if (response.status < 500) return;
    } catch {
      // The dev server is still compiling or binding its port.
    }
    await delay(500);
  }
  throw new Error(`Timed out waiting for the Next.js test server to start.\n${getServerOutput()}`);
}

const port = await findPort();
const providerPort = await listen(providerServer);
const baseUrl = `http://${host}:${port}`;
const providerUrl = `http://${host}:${providerPort}`;
let serverProcess;
let testProcess;
let serverOutput = '';
let exitCode = 1;

try {
  console.log(`Starting temporary test server at ${baseUrl}`);
  serverProcess = run(process.execPath, [nextCli, 'dev', '--hostname', host, '--port', String(port)], {
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      UPSTASH_REDIS_REST_URL: '',
      UPSTASH_REDIS_REST_TOKEN: '',
      TRUSTED_CLIENT_IP_HEADER: 'x-test-client-ip',
      BREVO_API_KEY: 'automated-test-key',
      BREVO_SENDER_EMAIL: 'sender@example.com',
      BREVO_ADMIN_EMAIL: 'admin@example.com',
      BREVO_SITE_NAME: 'Automated Test Portfolio',
      BREVO_TEST_API_URL: `${providerUrl}/v3/smtp/email`,
      QUIET_TEST_EMAIL_LOGS: '1',
    },
  });
  const captureServerOutput = (chunk) => {
    serverOutput = `${serverOutput}${chunk}`.slice(-12_000);
  };
  serverProcess.stdout.on('data', captureServerOutput);
  serverProcess.stderr.on('data', captureServerOutput);
  await waitForServer(baseUrl, serverProcess, () => serverOutput);

  testProcess = run(process.execPath, [
    '--disable-warning=MODULE_TYPELESS_PACKAGE_JSON',
    '--test',
    'test cases/app-smoke.test.mjs',
    'test cases/security-units.test.mjs',
    'test cases/staging-abuse.test.mjs',
  ], {
    env: {
      ...process.env,
      TEST_BASE_URL: baseUrl,
      TEST_BREVO_MOCK_URL: providerUrl,
      QUIET_TEST_EMAIL_LOGS: '1',
    },
  });
  const result = await new Promise((resolve, reject) => {
    testProcess.once('error', reject);
    testProcess.once('exit', (code, signal) => resolve({ code, signal }));
  });
  exitCode = result.code ?? 1;
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
} finally {
  if (testProcess && testProcess.exitCode === null) testProcess.kill();
  if (serverProcess && serverProcess.exitCode === null) serverProcess.kill();
  await new Promise((resolve) => providerServer.close(resolve));
}

process.exitCode = exitCode;
