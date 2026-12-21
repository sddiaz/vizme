export const graphNodes = [
  { id: 'A', x: 90, y: 155 },
  { id: 'B', x: 230, y: 75 },
  { id: 'C', x: 230, y: 230 },
  { id: 'D', x: 385, y: 45 },
  { id: 'E', x: 385, y: 150 },
  { id: 'F', x: 540, y: 190 },
  { id: 'G', x: 540, y: 55 },
];
export const graphEdges = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['B', 'E'],
  ['C', 'F'],
  ['E', 'F'],
  ['D', 'G'],
  ['G', 'F'],
];

export function createGraphTrace(method = 'bfs', start = 'A', target = 'F') {
  if (!['bfs', 'dfs'].includes(method)) throw new Error('Unknown traversal method');
  const ids = graphNodes.map((node) => node.id);
  if (!ids.includes(start) || !ids.includes(target)) throw new Error('Unknown graph node');
  const neighbors = Object.fromEntries(ids.map((id) => [id, []]));
  graphEdges.forEach(([from, to]) => {
    neighbors[from].push(to);
    neighbors[to].push(from);
  });
  const frontier = [start];
  const discovered = new Set([start]);
  const visited = [];
  const previous = {};
  const steps = [];
  const record = (current, detail, path = []) =>
    steps.push({
      current,
      frontier: [...frontier],
      visited: [...visited],
      path: [...path],
      detail,
    });
  record(null, `Begin at ${start}. The frontier contains the places we can inspect next.`);
  while (frontier.length) {
    const current = method === 'bfs' ? frontier.shift() : frontier.pop();
    visited.push(current);
    record(
      current,
      `Visit ${current}. ${method === 'bfs' ? 'Take the oldest waiting station.' : 'Take the most recently discovered station.'}`,
    );
    if (current === target) {
      const path = [target];
      while (path[0] !== start) path.unshift(previous[path[0]]);
      record(current, `Found ${target}. The route is ${path.join(' → ')}.`, path);
      return steps;
    }
    const next = method === 'dfs' ? [...neighbors[current]].reverse() : neighbors[current];
    next.forEach((neighbor) => {
      if (discovered.has(neighbor)) return;
      discovered.add(neighbor);
      previous[neighbor] = current;
      frontier.push(neighbor);
      record(
        current,
        `Add ${neighbor} to the ${method === 'bfs' ? 'queue' : 'stack'}; it can be reached from ${current}.`,
      );
    });
  }
  record(null, `${target} cannot be reached from ${start}.`);
  return steps;
}
