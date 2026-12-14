import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRateLimitBackendFailure } from '../src/lib/rate-limit-fallback.ts';

const baseUrl = process.env.TEST_BASE_URL;

test('chatbot rate limit blocks excessive requests from one client', async () => {
  assert.ok(baseUrl, 'TEST_BASE_URL must point to the temporary local test server');
  const responses = [];
  for (let index = 0; index < 6; index += 1) {
    responses.push(await fetch(new URL('/api/chatbot-email', baseUrl), {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: baseUrl,
        'x-test-client-ip': '198.51.100.239',
      },
      body: '{}',
    }));
  }
  assert.deepEqual(responses.map(({ status }) => status), [400, 400, 400, 400, 400, 429]);
  assert.match(responses[5].headers.get('retry-after') ?? '', /^\d+$/);
});

test('production rate limiter fails closed instead of using memory when Redis is unavailable', () => {
  let memoryFallbackCalled = false;
  const result = resolveRateLimitBackendFailure(true, () => {
    memoryFallbackCalled = true;
    return { ok: true };
  });

  assert.deepEqual(result, { ok: false, retryAfterSec: 60, reason: 'unavailable' });
  assert.equal(memoryFallbackCalled, false);
});
