import { createSortingTrace, sortingAlgorithms } from './sortingTrace';

test.each(sortingAlgorithms.map((item) => [item.name, item.id]))(
  '%s sorts repeated values and preserves the input',
  (_name, id) => {
    const input = [7, 2, 7, 1, 4, 0];
    const trace = createSortingTrace(input, id);
    expect(input).toEqual([7, 2, 7, 1, 4, 0]);
    expect(trace[0].values).toEqual(input);
    expect(trace[trace.length - 1].values).toEqual([0, 1, 2, 4, 7, 7]);
    expect(trace.every((step) => step.values.length === input.length)).toBe(true);
  },
);

test('radix sort handles multiple digit positions', () => {
  const trace = createSortingTrace([91, 3, 102, 12], 'radix');
  expect(trace[trace.length - 1].values).toEqual([3, 12, 91, 102]);
});
