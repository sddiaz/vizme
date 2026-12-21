import { createGraphTrace } from './graphTrace';

test.each(['bfs', 'dfs'])('%s reaches F from A without revisiting nodes', (method) => {
  const trace = createGraphTrace(method);
  const last = trace[trace.length - 1];
  expect(last.path[0]).toBe('A');
  expect(last.path[last.path.length - 1]).toBe('F');
  expect(new Set(last.visited).size).toBe(last.visited.length);
});

test('BFS finds the shortest hop route in the sample network', () => {
  const last = createGraphTrace('bfs').at(-1);
  expect(last.path).toEqual(['A', 'C', 'F']);
});
