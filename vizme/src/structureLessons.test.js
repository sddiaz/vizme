import { reverseSteps, treeDepthSteps } from './structureLessons';

test('list reversal changes each link and handles an empty list', () => {
  const steps = reverseSteps();
  expect(steps.at(-1).links).toEqual([-1, 0, 1, 2]);
  expect(steps.at(-1).previous).toBe(3);
  expect(reverseSteps([])).toHaveLength(1);
});

test('tree depth trace computes the depth of each subtree', () => {
  const final = treeDepthSteps().at(-1);
  expect(final.depths).toEqual({ 0: 3, 1: 2, 2: 1, 3: 1, 4: 1 });
});
