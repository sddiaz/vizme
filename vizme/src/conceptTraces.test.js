import {
  arrayValues,
  createHashTrace,
  createShortestTrace,
  createTopoTrace,
  createWindowTrace,
  createHeapTrace,
  createUnionTrace,
  createTspTrace,
  scoreStream,
  hashKey,
} from './conceptTraces';

test('hash lookup follows a collision chain and distinguishes keys', () => {
  expect(hashKey('Ada')).toBe(hashKey('Maya'));
  const trace = createHashTrace('Maya');
  const final = trace[trace.length - 1];
  expect(final.found).toBe(true);
  expect(final.activeKey).toBe('Maya');
  expect(final.comparisons).toBeGreaterThan(1);
  expect(createHashTrace('Zoe').at(-1).found).toBe(false);
});

test('sliding window returns the largest contiguous sum', () => {
  for (const size of [2, 3, 4]) {
    const sums = arrayValues
      .slice(0, arrayValues.length - size + 1)
      .map((_, start) => arrayValues.slice(start, start + size).reduce((a, b) => a + b, 0));
    const final = createWindowTrace(size).at(-1);
    expect(final.bestSum).toBe(Math.max(...sums));
    expect(final.bestStart).toBe(sums.indexOf(final.bestSum));
  }
});

test('topological order puts every prerequisite before its dependent', () => {
  const order = createTopoTrace().at(-1).order;
  for (const [from, to] of [
    ['A', 'C'],
    ['B', 'C'],
    ['C', 'D'],
    ['C', 'E'],
    ['D', 'F'],
    ['E', 'F'],
  ]) {
    expect(order.indexOf(from)).toBeLessThan(order.indexOf(to));
  }
});

test('shortest path finds the minimum cost route', () => {
  const final = createShortestTrace().at(-1);
  expect(final.distance.F).toBe(13);
  expect(final.path).toEqual(['A', 'C', 'B', 'D', 'E', 'F']);
});

test('top-K heap retains the largest scores and keeps the minimum at its root', () => {
  for (const limit of [2, 3, 4]) {
    const final = createHeapTrace(limit).at(-1);
    expect([...final.heap].sort((a, b) => b - a)).toEqual(
      [...scoreStream].sort((a, b) => b - a).slice(0, limit),
    );
    expect(final.heap[0]).toBe(Math.min(...final.heap));
  }
});

test('Union-Find joins all stations into one connected component', () => {
  const trace = createUnionTrace();
  expect(trace[0].groupCount).toBe(6);
  expect(trace.at(-1).groupCount).toBe(1);
  expect(new Set(Object.values(trace.at(-1).group)).size).toBe(1);
});

test('exact traveling salesperson tour improves on nearest neighbor', () => {
  const quick = createTspTrace('nearest').at(-1);
  const exact = createTspTrace('optimal').at(-1);
  expect(quick.path[0]).toBe('A');
  expect(quick.path.at(-1)).toBe('A');
  expect(new Set(quick.path).size).toBe(5);
  expect(exact.cost).toBe(19);
  expect(quick.cost).toBe(24);
});
