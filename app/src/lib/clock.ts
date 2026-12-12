import 'server-only';

/**
 * The current time. End-to-end tests pin it with HAVEN_FAKE_NOW so "today" is always the same
 * weekday; the override is ignored in production. /api/test/clock can move it for a single test.
 */
export function now(): Date {
  if (process.env.NODE_ENV === 'production') return new Date();
  const fake = (globalThis as { havenTestNow?: string }).havenTestNow ?? process.env.HAVEN_FAKE_NOW;
  return fake ? new Date(fake) : new Date();
}

