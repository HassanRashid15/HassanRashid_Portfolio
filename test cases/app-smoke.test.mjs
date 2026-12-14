import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const baseUrl = process.env.TEST_BASE_URL ?? 'http://localhost:3000';

async function get(path) {
  return fetch(new URL(path, baseUrl), { redirect: 'manual' });
}

async function post(
  path,
  body,
  origin = baseUrl,
  clientIp = `198.51.100.${Math.floor(Math.random() * 200) + 1}`,
) {
  return fetch(new URL(path, baseUrl), {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin,
      'x-forwarded-for': clientIp,
      'x-test-client-ip': clientIp,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function postChunked(path, body) {
  const payload = typeof body === 'string' ? body : JSON.stringify(body);
  const bytes = new TextEncoder().encode(payload);
  const stream = new ReadableStream({
    start(controller) {
      for (let offset = 0; offset < bytes.length; offset += 4096) {
        controller.enqueue(bytes.slice(offset, offset + 4096));
      }
      controller.close();
    },
  });
  return fetch(new URL(path, baseUrl), {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: baseUrl,
      'x-forwarded-for': `198.51.100.${Math.floor(Math.random() * 200) + 1}`,
      'x-test-client-ip': `198.51.100.${Math.floor(Math.random() * 200) + 1}`,
    },
    body: stream,
    duplex: 'half',
  });
}

test('home page responds successfully and includes the portfolio shell', async () => {
  const response = await get('/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html/i);
  assert.match(html, /<body/i);
  assert.match(html, /Hassan|Portfolio/i);
  const csp = response.headers.get('content-security-policy') ?? '';
  assert.match(csp, /img-src[^;]*https:\/\/ui-avatars\.com/);
  assert.doesNotMatch(csp, /img-src[^;]*\bhttps:(?:\s|;|$)/);
});

for (const path of ['/projects', '/demo', '/qr']) {
  test(`${path} page responds successfully`, async () => {
    const response = await get(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') ?? '', /text\/html/i);
    assert.match(await response.text(), /<html/i);
  });
}

test('unknown route returns the not-found status and UI', async () => {
  const response = await get('/route-that-does-not-exist-for-test');
  assert.equal(response.status, 404);
  assert.match(await response.text(), /Page Not Found|404/i);
});

test('QR page references a QR image that is served', async () => {
  const page = await get('/qr');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /qr-code\.png/);
  const image = await get('/qr-code.png');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type') ?? '', /image\//i);
});

test('resume endpoint serves a PDF with download safety headers', async () => {
  const response = await get('/api/resume');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /application\/pdf/i);
  assert.match(response.headers.get('content-disposition') ?? '', /Hassan-Rashid-CV\.pdf/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  const bytes = new Uint8Array(await response.arrayBuffer());
  assert.deepEqual(Array.from(bytes.slice(0, 4)), [0x25, 0x50, 0x44, 0x46]);
});

test('request-preview rejects malformed JSON', async () => {
  const response = await post('/api/request-preview', '{bad json');
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Invalid JSON/i);
});

test('request-preview rejects a JSON payload above the body-size cap', async () => {
  const response = await postChunked('/api/request-preview', {
    projectId: 'sample-project',
    projectTitle: 'Sample Project',
    name: 'Test User',
    email: 'test@example.com',
    message: 'x'.repeat(17 * 1024),
  });
  assert.equal(response.status, 413);
  assert.match((await response.json()).error, /too large/i);
});

test('request-preview rejects missing required fields', async () => {
  const response = await post('/api/request-preview', {});
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Missing required fields/i);
});

test('request-preview rejects invalid email without sending email', async () => {
  const response = await post('/api/request-preview', {
    projectId: 'secure-access-hub',
    projectTitle: 'Sample Project',
    name: 'Test User',
    email: 'not-an-email',
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Invalid email/i);
});

test('email endpoints reject requests from an unexpected origin', async () => {
  for (const path of ['/api/send-email', '/api/chatbot-email', '/api/request-preview']) {
    const response = await post(path, {}, 'https://attacker.invalid');
    assert.ok(response.status === 400 || response.status === 403, `${path} returned ${response.status}`);
  }
});

test('email endpoint rejects an origin with a different scheme on the same host', async () => {
  const requestUrl = new URL(baseUrl);
  const mismatchedOrigin = `https://${requestUrl.host}`;
  const response = await post('/api/request-preview', {}, mismatchedOrigin);
  assert.equal(response.status, 403);
});

test('contact email endpoint never reports success for an empty payload', async () => {
  const response = await post('/api/send-email', {});
  assert.notEqual(response.status, 200);
  assert.ok([400, 429, 503].includes(response.status), `Unexpected status ${response.status}`);
});

test('chatbot email endpoint never reports success for an empty payload', async () => {
  const response = await post('/api/chatbot-email', {});
  assert.notEqual(response.status, 200);
  assert.ok([400, 429, 503].includes(response.status), `Unexpected status ${response.status}`);
});

test('chatbot email endpoint rate limits repeated requests from the same client', async () => {
  const responses = [];
  for (let index = 0; index < 6; index += 1) {
    responses.push(await post('/api/chatbot-email', {}, baseUrl, '198.51.100.222'));
  }

  assert.equal(responses[5].status, 429);
  assert.match(responses[5].headers.get('retry-after') ?? '', /^\d+$/);
});

test('contact endpoint rejects past meeting dates', async () => {
  const response = await post('/api/send-email', {
    name: 'Test User',
    email: 'test@example.com',
    message: 'Automated security check',
    dateTime: '2000-01-01T09:00:00.000Z',
    timeZone: 'UTC',
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /future/i);
});

test('contact endpoint rejects future times outside the offered slots', async () => {
  const response = await post('/api/send-email', {
    name: 'Test User',
    email: 'test@example.com',
    message: 'Automated security check',
    dateTime: '2099-01-01T13:00:00.000Z',
    timeZone: 'UTC',
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /available meeting times/i);
});

test('contact endpoint rejects an invalid time zone', async () => {
  const response = await post('/api/send-email', {
    name: 'Test User',
    email: 'test@example.com',
    message: 'Automated security check',
    dateTime: '2099-01-01T09:00:00.000Z',
    timeZone: 'Not/A_Real_Timezone',
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /time zone/i);
});

test('preview requests use canonical project content and hide provider failures', {
  skip: !process.env.TEST_BREVO_MOCK_URL,
}, async () => {
  const before = await fetch(`${process.env.TEST_BREVO_MOCK_URL}/__test/requests`).then((response) => response.json());
  const response = await post('/api/request-preview', {
    projectId: 'secure-access-hub',
    projectTitle: 'Forged preview title',
    projectDescription: 'Forged preview description',
    projectImage: 'https://attacker.invalid/tracker.png',
    name: 'Test User',
    email: 'test@example.com',
  });

  assert.equal(response.status, 500);
  const responseBody = await response.json();
  assert.match(responseBody.error, /Unable to send your request/i);
  assert.doesNotMatch(JSON.stringify(responseBody), /private provider diagnostic|automated-test-key/i);

  const after = await fetch(`${process.env.TEST_BREVO_MOCK_URL}/__test/requests`).then((result) => result.json());
  assert.equal(after.length, before.length + 1);
  const projects = JSON.parse(await readFile(new URL('../src/data/projects.json', import.meta.url), 'utf8'));
  const canonicalTitle = projects.find((project) => project.id === 'secure-access-hub').title;
  assert.match(after.at(-1).htmlContent, new RegExp(canonicalTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.doesNotMatch(after.at(-1).htmlContent, /Forged preview title|attacker\.invalid/);
});

test('valid booking request returns a safe error when the email provider fails', {
  skip: !process.env.TEST_BREVO_MOCK_URL,
}, async () => {
  const response = await post('/api/send-email', {
    name: 'Test User',
    email: 'test@example.com',
    message: 'Automated provider failure case',
    dateTime: '2099-01-01T09:00:00.000Z',
    timeZone: 'UTC',
  });

  assert.equal(response.status, 500);
  const responseBody = await response.json();
  assert.match(responseBody.error, /Unable to send your message/i);
  assert.doesNotMatch(JSON.stringify(responseBody), /private provider diagnostic|automated-test-key/i);
});

