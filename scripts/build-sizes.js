import fs from 'node:fs';
import path from 'node:path';

const nextDir = path.join(process.cwd(), '.next');
const manifestPath = path.join(nextDir, 'app-build-manifest.json');
const routeMapPath = path.join(nextDir, 'app-path-routes-manifest.json');

if (!fs.existsSync(manifestPath)) {
  console.error('Missing .next/app-build-manifest.json. Run `npm run build` first.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const routeMap = fs.existsSync(routeMapPath)
  ? JSON.parse(fs.readFileSync(routeMapPath, 'utf8'))
  : {};

const routes = Object.entries(manifest.pages)
  .filter(([route]) => route !== '/layout')
  .map(([route, files]) => {
    const routePath = routeMap[route] ?? route;
    const jsFiles = files.filter((file) => file.endsWith('.js'));
    const bytes = jsFiles.reduce((sum, file) => {
      const filePath = path.join(nextDir, file);
      if (!fs.existsSync(filePath)) {
        console.warn(`Missing file for route ${route}: ${file}`);
        return sum;
      }
      return sum + fs.statSync(filePath).size;
    }, 0);
    return { route: routePath, bytes, fileCount: jsFiles.length };
  })
  .sort((a, b) => a.bytes - b.bytes);

const pad = (value, length) => String(value).padStart(length, ' ');
console.log('Route bundle sizes in bytes (JS only)');
console.log('-----------------------------------');
console.log(`${pad('Route', 30)}  ${pad('Files', 5)}  ${pad('Bytes', 10)}`);
console.log(`${'-'.repeat(30)}  ${'-'.repeat(5)}  ${'-'.repeat(10)}`);
routes.forEach(({ route, bytes, fileCount }) => {
  console.log(`${route.padEnd(30)}  ${pad(fileCount, 5)}  ${pad(bytes, 10)}`);
});

const sharedFiles = manifest.pages['/layout'] ?? [];
const sharedSize = sharedFiles
  .filter((file) => file.endsWith('.js'))
  .reduce((sum, file) => {
    const filePath = path.join(nextDir, file);
    return fs.existsSync(filePath) ? sum + fs.statSync(filePath).size : sum;
  }, 0);

console.log('\nShared root JS size: ' + sharedSize + ' bytes');
