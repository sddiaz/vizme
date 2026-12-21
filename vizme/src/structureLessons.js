export const structureLessons = {
  'linked-lists': {
    id: 'linked-lists',
    name: 'Linked lists',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['linked list', 'reverse', 'pointer', 'cycle', 'slow fast'],
    problem: 'How do you reverse a chain of items when each item only knows the next one?',
    context:
      'A linked list is a chain: each item holds a value and a link to the item after it, and you can only move forward. To reverse it, turn every link around so it points to the item before.',
    idea: 'Save where a link points before you turn it around, or you lose the rest of the chain.',
    methods: [
      ['Reverse a list', 'Point each item back to the one before it.'],
      [
        'Fast and slow pointers',
        'Move two pointers at different speeds to find the middle or detect a cycle.',
      ],
      ['Merge lists', 'Take the smaller front item until both lists are empty.'],
    ],
    sources: [['NeetCode 150', 'https://neetcode.io/practice/practice/neetcode150']],
  },
  trees: {
    id: 'trees',
    name: 'Binary trees',
    type: 'Data structure',
    status: 'Interactive study',
    tags: ['tree', 'binary tree', 'dfs', 'bfs', 'depth', 'recursive', 'bst'],
    problem: 'How many levels deep is a tree?',
    context:
      'A tree is like a family tree or a folder structure: one item at the top (the root) with branches leading down. In a binary tree, each item has at most two branches, left and right. The depth is the number of items on the longest path from the top to the bottom.',
    idea: 'An item’s depth is one for itself plus the depth of its deeper side.',
    methods: [
      ['Depth-first search', 'Follow one branch, then come back and try the other.'],
      ['Breadth-first search', 'Visit every item on one level before moving down.'],
      ['Binary search tree', 'Smaller values go left; larger values go right.'],
    ],
    sources: [['NeetCode 150', 'https://neetcode.io/practice/practice/neetcode150']],
  },
};
export function reverseSteps(values = [1, 2, 3, 4]) {
  const steps = [
    {
      links: values.map((_, i) => (i + 1 < values.length ? i + 1 : -1)),
      current: 0,
      previous: -1,
      detail: 'Start at the first item. Nothing has been reversed yet.',
    },
  ];
  const links = [...steps[0].links];
  let previous = -1,
    current = values.length ? 0 : -1;
  while (current !== -1) {
    const next = links[current];
    links[current] = previous;
    previous = current;
    current = next;
    steps.push({
      links: [...links],
      current,
      previous,
      detail: `Turn the link from ${values[previous]} around. ${current === -1 ? 'The whole list is reversed.' : `Next, visit ${values[current]}.`}`,
    });
  }
  return steps;
}
export const treeNodes = [
  { id: 0, value: 4, x: 300, y: 50, left: 1, right: 2 },
  { id: 1, value: 2, x: 150, y: 140, left: 3, right: 4 },
  { id: 2, value: 7, x: 450, y: 140, left: -1, right: -1 },
  { id: 3, value: 1, x: 75, y: 235, left: -1, right: -1 },
  { id: 4, value: 3, x: 225, y: 235, left: -1, right: -1 },
];
export function treeDepthSteps() {
  const steps = [
    { current: -1, depths: {}, detail: 'Start at the top. We need the longest path down.' },
  ];
  const depths = {};
  function visit(id) {
    if (id === -1) return 0;
    const node = treeNodes[id];
    steps.push({
      current: id,
      depths: { ...depths },
      detail: `Visit ${node.value}. First check its left and right sides.`,
    });
    const depth = 1 + Math.max(visit(node.left), visit(node.right));
    depths[id] = depth;
    steps.push({
      current: id,
      depths: { ...depths },
      detail: `${node.value} has depth ${depth}: one for itself, plus the deeper side.`,
    });
    return depth;
  }
  visit(0);
  steps.push({
    current: -1,
    depths: { ...depths },
    detail: `The longest path has ${depths[0]} items. The tree’s depth is ${depths[0]}.`,
  });
  return steps;
}
