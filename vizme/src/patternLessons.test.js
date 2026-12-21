import { patternTrace } from './patternLessons';

test('dynamic programming traces finish with the correct counts', () => {
  expect(patternTrace('dynamic-programming').at(-1).cells.at(-1)).toBe(13);
  expect(patternTrace('grid-dp').at(-1).cells.at(-1)).toBe(6);
});
test('backtracking produces all eight subsets', () => {
  const recorded = patternTrace('backtracking').at(-1).recorded;
  expect(recorded).toHaveLength(8);
  expect(new Set(recorded).size).toBe(8);
  expect(patternTrace('backtracking', [5, 6]).at(-1).recorded).toHaveLength(4);
});
test('greedy, interval and bit traces reach correct results', () => {
  expect(patternTrace('greedy').at(-1).best).toBe(5);
  expect(patternTrace('greedy', [9, 8, 7]).at(-1).best).toBe(0);
  expect(patternTrace('intervals').at(-1).cells).toEqual(['1–6', '8–12']);
  expect(patternTrace('bit-manipulation').at(-1).detail).toContain('leaving 4');
  expect(patternTrace('bit-manipulation', [7, 3, 7]).at(-1).detail).toContain('leaving 3');
});
test('pattern traces accept custom sizes', () => {
  expect(patternTrace('dynamic-programming', 4).at(-1).cells.at(-1)).toBe(5);
  expect(patternTrace('grid-dp', [2, 4]).at(-1).cells.at(-1)).toBe(4);
});
