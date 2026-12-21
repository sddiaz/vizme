import { patternTrace } from './patternLessons';

test('dynamic programming traces finish with the correct counts', () => {
  expect(patternTrace('dynamic-programming').at(-1).cells.at(-1)).toBe(13);
  expect(patternTrace('grid-dp').at(-1).cells.at(-1)).toBe(6);
});
test('backtracking produces all eight subsets', () => {
  const records = patternTrace('backtracking').filter((step) => step.detail.startsWith('Record'));
  expect(records).toHaveLength(8);
  expect(new Set(records.map((step) => step.cells.join(','))).size).toBe(8);
});
test('greedy, interval and bit traces reach correct results', () => {
  expect(patternTrace('greedy').at(-1).detail).toContain('best profit: 5');
  expect(patternTrace('intervals').at(-1).cells).toEqual(['1–6', '8–12']);
  expect(patternTrace('bit-manipulation').at(-1).detail).toContain('result is 4');
});
