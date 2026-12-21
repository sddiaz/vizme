import { createSearchTrace, evaluateGuesses } from './searchTrace';

test('binary search finds the target with fewer inspections than linear search', () => {
  const binary = createSearchTrace('binary').at(-1);
  const linear = createSearchTrace('linear').at(-1);
  expect(binary.found).toBe(true);
  expect(linear.found).toBe(true);
  expect(binary.comparisons).toBeLessThan(linear.comparisons);
});

test('missing values end with a clear result', () => {
  expect(createSearchTrace('binary', [1, 3, 5], 4).at(-1).detail).toContain('not in the list');
});

test('opening cards rules out the side that cannot hold the target', () => {
  const values = [2, 4, 6, 9, 13];
  const afterMiddle = evaluateGuesses(values, 9, [2]);
  expect([...afterMiddle.eliminated].sort()).toEqual([0, 1, 2]);
  expect(afterMiddle.remaining).toEqual([3, 4]);
  expect(evaluateGuesses(values, 9, [2, 3]).found).toBe(3);
  const missing = evaluateGuesses(values, 5, [2, 1]);
  expect(missing.remaining).toEqual([]);
});
