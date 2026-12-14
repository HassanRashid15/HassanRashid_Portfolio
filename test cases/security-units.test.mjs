import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRateLimitBackendFailure } from '../src/lib/rate-limit-fallback.ts';
import { validateMeetingSlot } from '../src/lib/meeting-schedule.ts';
import { sendBrevoEmail } from '../src/lib/brevo-mail.ts';

test('production rate limiting fails closed when shared Redis is unavailable', () => {
  let memoryFallbackCalled = false;
  const result = resolveRateLimitBackendFailure(true, () => {
    memoryFallbackCalled = true;
    return { ok: true };
  });

  assert.deepEqual(result, { ok: false, retryAfterSec: 60, reason: 'unavailable' });
  assert.equal(memoryFallbackCalled, false);
});

test('development rate limiting uses its local fallback when Redis is unavailable', () => {
  const result = resolveRateLimitBackendFailure(false, () => ({ ok: true }));
  assert.deepEqual(result, { ok: true });
});

test('booking validator accepts an offered local time across a time-zone offset', () => {
  assert.deepEqual(
    validateMeetingSlot('2030-06-01T13:00:00.000Z', 'America/New_York', 0),
    { valid: true },
  );
});

test('booking validator rejects a time that is not one of the offered slots', () => {
  assert.deepEqual(
    validateMeetingSlot('2030-06-01T13:00:00.000Z', 'UTC', 0),
    { valid: false, reason: 'invalid_slot' },
  );
});

test('Brevo success response is parsed without contacting the provider in tests', async () => {
  const originalFetch = globalThis.fetch;
  let captured;
  globalThis.fetch = async (url, options) => {
    captured = { url: String(url), options };
    return new Response(JSON.stringify({ messageId: 'test-message-id' }), { status: 201 });
  };

  try {
    const result = await sendBrevoEmail(
      { apiKey: 'test-key', senderEmail: 'sender@example.com', senderName: 'Test', adminEmail: 'admin@example.com', siteName: 'Test' },
      { subject: 'Test only' },
      'TEST',
    );
    assert.equal(result.messageId, 'test-message-id');
    assert.equal(captured.url, 'https://api.brevo.com/v3/smtp/email');
    assert.equal(captured.options.headers['api-key'], 'test-key');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Brevo provider failure throws a generic error without exposing provider details', async () => {
  const originalFetch = globalThis.fetch;
  const originalError = console.error;
  globalThis.fetch = async () => new Response(JSON.stringify({ message: 'private provider diagnostic' }), { status: 503 });
  console.error = () => {};

  try {
    await assert.rejects(
      sendBrevoEmail(
        { apiKey: 'test-key', senderEmail: 'sender@example.com', senderName: 'Test', adminEmail: 'admin@example.com', siteName: 'Test' },
        { subject: 'Failure test' },
        'TEST',
      ),
      (error) => {
        assert.match(error.message, /Failed to dispatch TEST email/);
        assert.doesNotMatch(error.message, /private provider diagnostic|test-key/);
        return true;
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }
});
