import React, { useId, useState } from 'react';

const definitions = {
  'path compression':
    'When we find a group’s leader, we point everyone we passed straight to that leader. Next time, the search is shorter.',
  'union by rank':
    'Join the shorter tree under the taller one, so the paths to the leader stay short.',
  'hash function': 'A rule that turns a name or number into a place to look, like a locker number.',
  collision:
    'When two different keys are sent to the same place. We keep both and check which one we want.',
  bucket: 'A small container that holds the items sent to the same place.',
  root: 'The top item in a tree, or the leader used to name a group.',
  prefix: 'The beginning of a word. “ca” is a prefix of “cat” and “car”.',
  pivot:
    'A value picked as a reference: put smaller values on one side and larger ones on the other.',
  partition: 'Split items into groups, such as values smaller and larger than a chosen value.',
  frontier: 'The places we have found but have not explored yet.',
  node: 'One item in a network, like a station on a train map.',
  edge: 'A connection between two items, like a road between towns.',
  heap: 'A way to arrange items so the smallest or largest one is easy to grab.',
  'priority queue':
    'A waiting line where the most important item goes first, even if it arrived later.',
  'sliding window': 'A small stretch of a list that moves along one place at a time.',
  'monotonic stack': 'A stack kept in order, so old items that can no longer help can be removed.',
  stack: 'A pile where you add and remove things at the top, like a stack of plates.',
  queue: 'A waiting line: the first item added is the first one taken out.',
  dependency: 'Something that must happen before another thing can happen.',
  prerequisite: 'Something you need to finish before you can start the next thing.',
  'path compression and rank':
    'Shorten the paths to each group’s leader, and join groups in a way that keeps those paths short.',
};
const terms = Object.keys(definitions).sort((a, b) => b.length - a.length);
const pattern = new RegExp(`\\b(${terms.join('|')})(s|es)?\\b`, 'gi');

function Term({ text, definition }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span className="term-wrap">
      <button
        type="button"
        className="term-trigger"
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onBlur={() => setOpen(false)}
      >
        {text}
      </button>
      <span id={id} role="tooltip" className={`term-tooltip ${open ? 'term-tooltip-open' : ''}`}>
        {definition}
      </span>
    </span>
  );
}

export default function ExplainTerms({ children }) {
  if (typeof children !== 'string') return children;
  return children.split(pattern).reduce((parts, part, index, all) => {
    if (!part) return parts;
    const definition = definitions[part.toLowerCase()];
    if (definition && index % 3 === 1) {
      const suffix = all[index + 1] || '';
      parts.push(<Term key={index} text={part + suffix} definition={definition} />);
    } else if (index % 3 !== 2) parts.push(part);
    return parts;
  }, []);
}
