import { createTrieTrace } from './trieTrace';
test('trie search finds words sharing a prefix', () => {
  expect(createTrieTrace('te').at(-1).matches).toEqual(['tea', 'ten']);
  expect(createTrieTrace('inn').at(-1).matches).toEqual(['inn']);
  expect(createTrieTrace('ta').at(-1).matches).toEqual([]);
});
