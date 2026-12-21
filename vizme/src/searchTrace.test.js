import { createSearchTrace } from './searchTrace';

test('binary search finds the target with fewer inspections than linear search', () => {
  const binary = createSearchTrace('binary').at(-1);
  const linear = createSearchTrace('linear').at(-1);
  expect(binary.found).toBe(true);
  expect(linear.found).toBe(true);
  expect(binary.comparisons).toBeLessThan(linear.comparisons);
});

test('missing values end with a clear result', () => {
  expect(createSearchTrace('binary', [1, 3, 5], 4).at(-1).detail).toContain('not in the catalog');
});
