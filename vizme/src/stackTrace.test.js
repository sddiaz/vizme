import { createMonotonicStackTrace } from './stackTrace';
test('monotonic stack resolves next warmer days in one pass', () => {
  const trace = createMonotonicStackTrace();
  expect(trace.at(-1).answers).toEqual([2, 1, 2, 1, null, null]);
  expect(trace.at(-1).stack).toEqual([4, 5]);
});
