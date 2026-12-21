export const hashContacts = [
  { key: 'Ada', value: 'Research' },
  { key: 'Cleo', value: 'Product' },
  { key: 'Leo', value: 'Finance' },
  { key: 'Maya', value: 'Engineering' },
];
export const hashSlotCount = 5;
// The demo hash: add up the letters' character codes, divide by the number of
// slots, and keep the remainder. Real hash functions mix the bits far more.
export const letterSum = (key) => [...key].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
export const hashKey = (key) => letterSum(key) % hashSlotCount;
const explainHash = (key) =>
  `${key}’s letter codes add up to ${letterSum(key)}. ${letterSum(key)} ÷ ${hashSlotCount} leaves a remainder of ${hashKey(key)}, so ${key} belongs in slot ${hashKey(key)}.`;

export function createHashTrace(target = 'Maya') {
  const slots = Array.from({ length: hashSlotCount }, () => []);
  const steps = [];
  let comparisons = 0;
  const record = (activeSlot, activeKey, detail, found = false) =>
    steps.push({
      slots: slots.map((bucket) => bucket.map((item) => ({ ...item }))),
      activeSlot,
      activeKey,
      detail,
      found,
      comparisons,
    });
  record(
    null,
    null,
    `First, store four contacts. Each name is turned into a slot number, and the contact goes in that slot.`,
  );
  for (const contact of hashContacts) {
    const slot = hashKey(contact.key);
    slots[slot].push(contact);
    record(
      slot,
      contact.key,
      `${explainHash(contact.key)} ${slots[slot].length > 1 ? `Slot ${slot} is already taken (a collision), so both names share it.` : ''}`.trim(),
    );
  }
  const slot = hashKey(target);
  record(
    slot,
    null,
    `Now look up ${target}. Do the same math: ${explainHash(target)} Go straight there, with no need to check the other slots.`,
  );
  for (const contact of slots[slot]) {
    comparisons += 1;
    const found = contact.key === target;
    record(
      slot,
      contact.key,
      found
        ? `Found ${target}: ${contact.value}. Only ${comparisons} ${comparisons === 1 ? 'name was' : 'names were'} checked.`
        : `${contact.key} is in this slot too, but it is not ${target}. Check the next name in the slot.`,
      found,
    );
    if (found) return steps;
  }
  record(
    slot,
    null,
    `${target} is not in slot ${slot}, so ${target} is not stored anywhere. No other slot needed checking.`,
  );
  return steps;
}

export const arrayValues = [4, 7, 2, 9, 5, 8, 3];
export function createWindowTrace(windowSize = 3, values = arrayValues) {
  if (!Number.isInteger(windowSize) || windowSize < 1 || windowSize > values.length)
    throw new Error('Invalid window size');
  const steps = [
    {
      start: null,
      size: windowSize,
      sum: 0,
      bestSum: 0,
      bestStart: null,
      values,
      detail: `Find the ${windowSize}-day stretch with the most visits.`,
    },
  ];
  let sum = 0;
  let bestSum = -Infinity;
  let bestStart = null;
  for (let index = 0; index < values.length; index += 1) {
    sum += values[index];
    if (index >= windowSize) sum -= values[index - windowSize];
    if (index < windowSize - 1) continue;
    const start = index - windowSize + 1;
    if (sum > bestSum) {
      bestSum = sum;
      bestStart = start;
    }
    steps.push({
      start,
      values,
      size: windowSize,
      sum,
      bestSum,
      bestStart,
      detail: `Days ${start + 1}–${index + 1} total ${sum}. ${bestStart === start ? 'This is the best stretch so far.' : `The best remains ${bestSum}.`}`,
    });
  }
  steps.push({
    ...steps[steps.length - 1],
    detail: `The busiest ${windowSize}-day stretch is days ${bestStart + 1}–${bestStart + windowSize}, with ${bestSum} visits.`,
  });
  return steps;
}

export const topoNodes = [
  { id: 'A', label: 'Intro CS', x: 75, y: 110 },
  { id: 'B', label: 'Calculus', x: 75, y: 250 },
  { id: 'C', label: 'Algorithms', x: 250, y: 180 },
  { id: 'D', label: 'AI', x: 430, y: 95 },
  { id: 'E', label: 'Systems', x: 430, y: 260 },
  { id: 'F', label: 'Capstone', x: 610, y: 180 },
];
export const topoEdges = [
  ['A', 'C'],
  ['B', 'C'],
  ['C', 'D'],
  ['C', 'E'],
  ['D', 'F'],
  ['E', 'F'],
];
export function createTopoTrace() {
  const indegree = Object.fromEntries(topoNodes.map((node) => [node.id, 0]));
  topoEdges.forEach(([, to]) => {
    indegree[to] += 1;
  });
  const queue = topoNodes.map((node) => node.id).filter((id) => indegree[id] === 0);
  const order = [];
  const steps = [];
  const record = (current, detail) =>
    steps.push({
      current,
      queue: [...queue],
      order: [...order],
      indegree: { ...indegree },
      detail,
    });
  record(null, 'Intro CS and Calculus have no prerequisites, so you can take either one first.');
  while (queue.length) {
    const current = queue.shift();
    order.push(current);
    record(
      current,
      `${topoNodes.find((node) => node.id === current).label} can be taken now. Mark it as taken and remove it from the prerequisites of later courses.`,
    );
    for (const [, to] of topoEdges.filter(([from]) => from === current)) {
      indegree[to] -= 1;
      if (indegree[to] === 0) queue.push(to);
      record(
        current,
        `${topoNodes.find((node) => node.id === to).label} has ${indegree[to]} unmet prerequisite${indegree[to] === 1 ? '' : 's'}${indegree[to] === 0 ? ' and is now ready' : ''}.`,
      );
    }
  }
  record(
    null,
    order.length === topoNodes.length
      ? `A valid order is ${order.map((id) => topoNodes.find((node) => node.id === id).label).join(' → ')}.`
      : 'A cycle of prerequisites prevents a complete order.',
  );
  return steps;
}

// For the "plan it yourself" mode: which prerequisites of a course are not taken yet.
export function missingPrerequisites(id, taken) {
  return topoEdges
    .filter(([, to]) => to === id)
    .map(([from]) => from)
    .filter((from) => !taken.includes(from));
}

// Total length of a route through the stops, by id.
export function tourCost(ids) {
  const byId = Object.fromEntries(tspNodes.map((node) => [node.id, node]));
  return ids
    .slice(1)
    .reduce((total, id, index) => total + tspDistance(byId[ids[index]], byId[id]), 0);
}

export const pathNodes = [
  { id: 'A', x: 70, y: 175 },
  { id: 'B', x: 245, y: 80 },
  { id: 'C', x: 245, y: 270 },
  { id: 'D', x: 440, y: 90 },
  { id: 'E', x: 440, y: 270 },
  { id: 'F', x: 625, y: 175 },
];
export const pathEdges = [
  ['A', 'B', 4],
  ['A', 'C', 2],
  ['C', 'B', 1],
  ['B', 'D', 5],
  ['C', 'D', 8],
  ['C', 'E', 10],
  ['D', 'E', 2],
  ['D', 'F', 6],
  ['E', 'F', 3],
];
export function createShortestTrace(start = 'A', target = 'F') {
  const ids = pathNodes.map((node) => node.id);
  if (!ids.includes(start) || !ids.includes(target)) throw new Error('Unknown node');
  const distance = Object.fromEntries(ids.map((id) => [id, Infinity]));
  const previous = {};
  const settled = [];
  const steps = [];
  distance[start] = 0;
  const record = (current, edge, detail, path = []) =>
    steps.push({
      current,
      edge,
      detail,
      path: [...path],
      settled: [...settled],
      distance: { ...distance },
    });
  record(null, null, `Start at ${start} with a cost of 0. Other costs are still unknown.`);
  while (settled.length < ids.length) {
    const candidates = ids.filter((id) => !settled.includes(id));
    const current = candidates.reduce(
      (best, id) => (distance[id] < distance[best] ? id : best),
      candidates[0],
    );
    if (!Number.isFinite(distance[current])) break;
    settled.push(current);
    record(
      current,
      null,
      `Settle ${current} at cost ${distance[current]}. No cheaper route to it remains.`,
    );
    if (current === target) break;
    for (const [from, to, weight] of pathEdges.filter(
      ([from, to]) => from === current || to === current,
    )) {
      const neighbor = from === current ? to : from;
      if (settled.includes(neighbor)) continue;
      const candidate = distance[current] + weight;
      if (candidate < distance[neighbor]) {
        distance[neighbor] = candidate;
        previous[neighbor] = current;
      }
      record(
        current,
        [current, neighbor],
        `Check ${current} → ${neighbor} (cost ${weight}). ${candidate === distance[neighbor] ? `Best known cost to ${neighbor}: ${distance[neighbor]}.` : `Keep the cheaper cost ${distance[neighbor]}.`}`,
      );
    }
  }
  const path = [];
  if (Number.isFinite(distance[target])) {
    for (let node = target; node; node = previous[node]) path.unshift(node);
  }
  record(
    target,
    null,
    path.length
      ? `The cheapest route is ${path.join(' → ')} at total cost ${distance[target]}.`
      : `${target} cannot be reached.`,
    path,
  );
  return steps;
}

export const scoreStream = [21, 14, 33, 9, 27, 40, 18];
export function createHeapTrace(limit = 3, stream = scoreStream) {
  if (!Number.isInteger(limit) || limit < 1 || limit > stream.length)
    throw new Error('Invalid heap size');
  const heap = [];
  const steps = [];
  const record = (seen, active, detail) =>
    steps.push({ seen, active, heap: [...heap], detail, stream });
  record(0, null, `Keep the top ${limit} scores without sorting the whole stream.`);
  for (let index = 0; index < stream.length; index += 1) {
    const score = stream[index];
    let detail;
    if (heap.length < limit) {
      heap.push(score);
      let child = heap.length - 1;
      while (child > 0) {
        const parent = Math.floor((child - 1) / 2);
        if (heap[parent] <= heap[child]) break;
        [heap[parent], heap[child]] = [heap[child], heap[parent]];
        child = parent;
      }
      detail = `Add ${score}. The smallest kept score stays at the root.`;
    } else if (score > heap[0]) {
      const removed = heap[0];
      heap[0] = score;
      let parent = 0;
      while (true) {
        const left = parent * 2 + 1;
        const right = left + 1;
        if (left >= heap.length) break;
        const smallest = right < heap.length && heap[right] < heap[left] ? right : left;
        if (heap[parent] <= heap[smallest]) break;
        [heap[parent], heap[smallest]] = [heap[smallest], heap[parent]];
        parent = smallest;
      }
      detail = `${score} beats the smallest kept score, ${removed}. Replace the root and restore the heap.`;
    } else {
      detail = `${score} does not beat the smallest kept score, ${heap[0]}. Discard it.`;
    }
    record(index + 1, score, detail);
  }
  record(
    stream.length,
    null,
    `The top ${limit} scores are ${[...heap].sort((a, b) => b - a).join(', ')}.`,
  );
  return steps;
}

export const unionNodes = [
  { id: 'A', x: 100, y: 90 },
  { id: 'B', x: 290, y: 65 },
  { id: 'C', x: 480, y: 95 },
  { id: 'D', x: 480, y: 270 },
  { id: 'E', x: 290, y: 295 },
  { id: 'F', x: 100, y: 260 },
];
export const unionEdges = [
  ['A', 'B'],
  ['C', 'D'],
  ['B', 'C'],
  ['E', 'F'],
  ['D', 'E'],
];
export function createUnionTrace() {
  const parent = Object.fromEntries(unionNodes.map((node) => [node.id, node.id]));
  const rank = Object.fromEntries(unionNodes.map((node) => [node.id, 0]));
  const steps = [];
  function find(id) {
    if (parent[id] !== id) parent[id] = find(parent[id]);
    return parent[id];
  }
  function record(edge, connected, detail) {
    const group = Object.fromEntries(unionNodes.map((node) => [node.id, find(node.id)]));
    steps.push({
      edge,
      connected: [...connected],
      group,
      detail,
      groupCount: new Set(Object.values(group)).size,
    });
  }
  const connected = [];
  record(
    null,
    connected,
    'Before any roads are built, each town is its own group and its own leader.',
  );
  for (const [from, to] of unionEdges) {
    const left = find(from),
      right = find(to);
    record(
      [from, to],
      connected,
      `Build a road ${from}–${to}. ${from}’s leader is ${left}; ${to}’s leader is ${right}.`,
    );
    if (left !== right) {
      if (rank[left] < rank[right]) parent[left] = right;
      else if (rank[left] > rank[right]) parent[right] = left;
      else {
        parent[right] = left;
        rank[left] += 1;
      }
    }
    connected.push([from, to]);
    record(
      [from, to],
      connected,
      left === right
        ? `${from} and ${to} share a leader, so they were already connected. This road closes a loop.`
        : `Different leaders, so merge: one leader now points to the other. There are now ${new Set(unionNodes.map((node) => find(node.id))).size} groups.`,
    );
  }
  record(null, connected, 'All six towns now belong to one connected group.');
  return steps;
}

export const tspNodes = [
  { id: 'A', x: 120, y: 70, gridX: 1, gridY: 1 },
  { id: 'B', x: 390, y: 70, gridX: 5, gridY: 1 },
  { id: 'C', x: 585, y: 285, gridX: 8, gridY: 6 },
  { id: 'D', x: 325, y: 242, gridX: 4, gridY: 5 },
  { id: 'E', x: 195, y: 156, gridX: 2, gridY: 3 },
];
export const tspDistance = (a, b) => Math.round(Math.hypot(a.gridX - b.gridX, a.gridY - b.gridY));
function permutations(items) {
  if (!items.length) return [[]];
  return items.flatMap((item, index) =>
    permutations(items.filter((_, position) => position !== index)).map((rest) => [item, ...rest]),
  );
}
export function createTspTrace(method = 'nearest') {
  if (!['nearest', 'optimal'].includes(method)) throw new Error('Unknown TSP method');
  const start = tspNodes[0];
  const cost = (route) =>
    route.slice(1).reduce((total, node, index) => total + tspDistance(route[index], node), 0);
  let route;
  if (method === 'optimal') {
    route = permutations(tspNodes.slice(1))
      .map((stops) => [start, ...stops, start])
      .reduce(
        (best, candidate) => (!best || cost(candidate) < cost(best) ? candidate : best),
        null,
      );
  } else {
    const remaining = tspNodes.slice(1);
    route = [start];
    while (remaining.length) {
      remaining.sort(
        (a, b) =>
          tspDistance(route[route.length - 1], a) - tspDistance(route[route.length - 1], b) ||
          a.id.localeCompare(b.id),
      );
      route.push(remaining.shift());
    }
    route.push(start);
  }
  const steps = [
    {
      path: ['A'],
      cost: 0,
      detail:
        method === 'nearest'
          ? 'Start at A. Repeatedly visit the closest unvisited stop.'
          : 'Compare every possible tour for this small map; show the shortest one.',
    },
  ];
  for (let index = 1; index < route.length; index += 1) {
    const path = route.slice(0, index + 1).map((node) => node.id);
    const total = cost(route.slice(0, index + 1));
    steps.push({
      path,
      cost: total,
      detail:
        index === route.length - 1
          ? `Return to A. This ${method === 'nearest' ? 'quick' : 'optimal'} tour costs ${total}.`
          : `Travel ${route[index - 1].id} → ${route[index].id} for ${tspDistance(route[index - 1], route[index])}. Total so far: ${total}.`,
    });
  }
  return steps;
}
