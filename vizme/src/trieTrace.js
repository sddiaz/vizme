export const trieWords = ['tea', 'ten', 'to', 'in', 'inn'];
export const trieNodes = [
  { id: 'root', label: '∅', x: 65, y: 150 },
  { id: 't', label: 't', x: 175, y: 70 },
  { id: 'i', label: 'i', x: 175, y: 225 },
  { id: 'te', label: 'e', x: 305, y: 40 },
  { id: 'to', label: 'o', x: 305, y: 110 },
  { id: 'in', label: 'n', x: 305, y: 225 },
  { id: 'tea', label: 'a', x: 455, y: 15 },
  { id: 'ten', label: 'n', x: 455, y: 75 },
  { id: 'inn', label: 'n', x: 455, y: 225 },
];
export const trieEdges = [
  ['root', 't'],
  ['root', 'i'],
  ['t', 'te'],
  ['t', 'to'],
  ['te', 'tea'],
  ['te', 'ten'],
  ['i', 'in'],
  ['in', 'inn'],
];
export function createTrieTrace(prefix = 'te') {
  const ids = new Set(trieNodes.map((node) => node.id));
  const steps = [
    {
      active: 'root',
      path: ['root'],
      matches: [],
      detail: `Start at the root. Follow the characters of “${prefix}” one by one.`,
    },
  ];
  let current = '';
  for (const letter of prefix) {
    current += letter;
    if (!ids.has(current)) {
      steps.push({
        active: null,
        path: [...steps.at(-1).path],
        matches: [],
        detail: `There is no ${letter} edge here. No stored word begins with “${prefix}”.`,
      });
      return steps;
    }
    steps.push({
      active: current,
      path: [...steps.at(-1).path, current],
      matches: [],
      detail: `Follow ${letter}. This path now spells “${current}”.`,
    });
  }
  const matches = trieWords.filter((word) => word.startsWith(prefix));
  steps.push({
    active: current || 'root',
    path: [...steps.at(-1).path],
    matches,
    detail: `${matches.length} ${matches.length === 1 ? 'word begins' : 'words begin'} with “${prefix}”: ${matches.join(', ') || 'none'}.`,
  });
  return steps;
}
