import React, { useState } from 'react';
import { codeExamples } from './codeExamples';
import { sortingCode } from './sortingCode';

const languages = [
  { id: 'cpp', label: 'C++20' },
  { id: 'python', label: 'Python 3.10+' },
  { id: 'typescript', label: 'TypeScript' },
];

function Snippet({ code, label }) {
  const [copyState, setCopyState] = useState('Copy code');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState('Copied');
    } catch {
      setCopyState('Copy unavailable');
    }
  }
  return (
    <div className="interview-code-panel">
      <div className="interview-code-toolbar">
        <span>{label}</span>
        <button type="button" onClick={copy} aria-label={`Copy ${label} code`}>
          {copyState}
        </button>
      </div>
      <pre aria-label={`${label} source code`}>
        {code.split('\n').map((line, index) => (
          <span className="interview-code-line" key={index}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <code>{line || ' '}</code>
          </span>
        ))}
      </pre>
    </div>
  );
}

const practice = {
  'dynamic-programming': [
    ['Climbing Stairs', 'climbing-stairs'],
    ['Coin Change', 'coin-change'],
  ],
  'grid-dp': [
    ['Unique Paths', 'unique-paths'],
    ['Longest Common Subsequence', 'longest-common-subsequence'],
  ],
  backtracking: [
    ['Subsets', 'subsets'],
    ['Combination Sum', 'combination-sum'],
  ],
  greedy: [
    ['Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock'],
    ['Jump Game', 'jump-game'],
  ],
  intervals: [
    ['Merge Intervals', 'merge-intervals'],
    ['Insert Interval', 'insert-interval'],
  ],
  'bit-manipulation': [
    ['Single Number', 'single-number'],
    ['Number of 1 Bits', 'number-of-1-bits'],
  ],
  'linked-lists': [
    ['Reverse Linked List', 'reverse-linked-list'],
    ['Linked List Cycle', 'linked-list-cycle'],
    ['Merge Two Sorted Lists', 'merge-two-sorted-lists'],
  ],
  trees: [
    ['Maximum Depth of Binary Tree', 'maximum-depth-of-binary-tree'],
    ['Invert Binary Tree', 'invert-binary-tree'],
    ['Binary Tree Level Order Traversal', 'binary-tree-level-order-traversal'],
  ],
  sorting: [
    ['Sort an Array', 'sort-an-array'],
    ['Merge Intervals', 'merge-intervals'],
  ],
  searching: [
    ['Binary Search', 'binary-search'],
    ['Search in Rotated Sorted Array', 'search-in-rotated-sorted-array'],
  ],
  'graph-traversal': [
    ['Number of Islands', 'number-of-islands'],
    ['Clone Graph', 'clone-graph'],
  ],
  stacks: [
    ['Daily Temperatures', 'daily-temperatures'],
    ['Valid Parentheses', 'valid-parentheses'],
  ],
  tries: [
    ['Implement Trie', 'implement-trie-prefix-tree'],
    ['Word Search II', 'word-search-ii'],
  ],
  'hash-tables': [
    ['Two Sum', 'two-sum'],
    ['Valid Anagram', 'valid-anagram'],
  ],
  arrays: [
    ['Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock'],
    [
      'Longest Substring Without Repeating Characters',
      'longest-substring-without-repeating-characters',
    ],
  ],
  heaps: [
    ['Kth Largest Element in an Array', 'kth-largest-element-in-an-array'],
    ['Top K Frequent Elements', 'top-k-frequent-elements'],
  ],
  'topological-sort': [
    ['Course Schedule', 'course-schedule'],
    ['Course Schedule II', 'course-schedule-ii'],
  ],
  'shortest-path': [
    ['Network Delay Time', 'network-delay-time'],
    ['Cheapest Flights Within K Stops', 'cheapest-flights-within-k-stops'],
  ],
  'union-find': [
    [
      'Number of Connected Components in an Undirected Graph',
      'number-of-connected-components-in-an-undirected-graph',
    ],
    ['Redundant Connection', 'redundant-connection'],
  ],
  'traveling-salesperson': [
    ['Shortest Path Visiting All Nodes', 'shortest-path-visiting-all-nodes'],
  ],
};
function PracticeLinks({ topicId }) {
  return (
    <div className="practice-links">
      <h3>Practice on LeetCode</h3>
      <ul>
        {practice[topicId].map(([name, slug]) => (
          <li key={slug}>
            <a href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeWorkbook({ topicId, algorithmId }) {
  const [language, setLanguage] = useState('python');
  const base = codeExamples[topicId];
  const example =
    topicId === 'sorting' && sortingCode[algorithmId]
      ? { main: sortingCode[algorithmId], bonus: null }
      : topicId === 'sorting' && algorithmId === 'quick'
        ? { main: { ...base.bonus, name: 'Quick sort' }, bonus: null }
        : topicId === 'sorting' && algorithmId !== 'merge'
          ? { main: null, bonus: null }
          : base;
  const selected = languages.find((item) => item.id === language);
  return (
    <section className="code-workbook" aria-labelledby={`${topicId}-code-title`}>
      <div className="code-workbook-head">
        <div>
          <span className="note-kicker">THE INTERVIEW VERSION</span>
          <h2 id={`${topicId}-code-title`}>Read the code</h2>
          <p>An interview implementation of the idea above.</p>
        </div>
        <div className="code-language-tabs" role="tablist" aria-label="Code language">
          {languages.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={language === item.id}
              onClick={() => setLanguage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" aria-label={`${selected.label} examples`}>
        {example.main ? (
          <>
            <div className="code-example-intro">
              <strong>{example.main.name}</strong>
              <span>{example.main.summary}</span>
            </div>
            <Snippet
              key={`${topicId}-${language}-main`}
              code={example.main.code[language]}
              label={`${example.main.name} in ${selected.label}`}
            />
          </>
        ) : (
          <p className="code-unavailable">
            Code for the selected sorting method is coming soon. Choose Merge sort or Quick sort to
            see its implementation.
          </p>
        )}
      </div>
      <PracticeLinks topicId={topicId} />
    </section>
  );
}

export default CodeWorkbook;
