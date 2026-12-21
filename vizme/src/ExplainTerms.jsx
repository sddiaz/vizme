import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

const definitions = {
  'path compression':
    'When we find a group’s leader, we point everyone we passed straight to that leader. Next time, the search is shorter.',
  'union by rank':
    'Join the shorter tree under the taller one, so the paths to the leader stay short.',
  'hash function': 'A rule that turns a name or number into a place to look, like a locker number.',
  'hash table':
    'A way to store values under names (keys) so you can jump straight to the right spot instead of searching.',
  collision:
    'When two different keys are sent to the same place. We keep both and check which one we want.',
  bucket: 'A small container that holds the items sent to the same place.',
  root: 'The top item in a tree, or the leader used to name a group.',
  prefix: 'The beginning of a word. “ca” is a prefix of “cat” and “car”.',
  trie: 'A tree of letters where words that start the same share the same path. Say “try”.',
  pivot:
    'A value picked as a reference: put smaller values on one side and larger ones on the other.',
  partition: 'Split items into groups, such as values smaller and larger than a chosen value.',
  frontier: 'The places we have found but have not explored yet.',
  node: 'One item in a network, like a station on a train map.',
  edge: 'A connection between two items, like a road between towns.',
  heap: 'A way to arrange items so the smallest or largest one is always at the top, ready to grab.',
  'priority queue':
    'A waiting line where the most important item goes first, even if it arrived later.',
  'sliding window': 'A small stretch of a list that moves along one place at a time.',
  'monotonic stack': 'A stack kept in order, so old items that can no longer help can be removed.',
  stack: 'A pile where you add and remove things at the top, like a stack of plates.',
  queue: 'A waiting line: the first item added is the first one taken out.',
  array: 'A row of values stored in order, each with a numbered position.',
  index:
    'The number that says where an item sits in a list. Counting starts at 0, so the first item is at index 0.',
  'linked list':
    'A chain of items where each item stores its value and a link to the next item. You can only move forward along the links.',
  'binary tree':
    'A tree where every item has at most two items below it: one on the left and one on the right.',
  xor: 'An operation on the bits (0s and 1s) of two numbers. Two equal numbers cancel out to 0.',
  bits: 'The 0s and 1s that a computer uses to write a number.',
  'dynamic programming':
    'Solve a big problem by solving smaller pieces first and saving each answer so it is never worked out twice.',
  backtracking:
    'Build an answer one choice at a time. When a choice does not work out, undo it and try another.',
  greedy: 'Always take the best-looking choice right now, without reconsidering earlier choices.',
  overlap: 'When two time slots share some of the same time.',
  cycle: 'A chain that loops back to where it started, so it never ends.',
  recursion:
    'When a function solves a problem by calling itself on a smaller piece of the same problem.',
  'base case':
    'The smallest version of a problem, answered directly so recursion knows when to stop.',
  recurrence: 'A rule that builds a new answer from answers you already have.',
  subproblem: 'A smaller version of the problem you are solving.',
  invariant:
    'A fact that stays true at every step of an algorithm. It is how you know the result is right.',
  'directed graph': 'A graph whose connections are one-way arrows.',
  dag: 'A directed acyclic graph: one-way arrows and no way to loop back to where you started.',
  'in-degree':
    'The number of arrows pointing into an item. Here, its number of unmet prerequisites.',
  'weighted graph': 'A graph where every connection has a cost, such as distance or travel time.',
  relaxing:
    'Checking whether a route through the current place is cheaper than the best one known, and updating it if so.',
  amortized:
    'Averaged over a whole run. One step may be slow, but the total stays low, so each step is cheap on average.',
  'stable sort': 'A sort that keeps equal values in the order they started in.',
  pointer: 'A stored reference that says where another item lives.',
  null: 'A special value meaning “nothing here”, such as the end of a linked list.',
  leaf: 'An item in a tree with nothing below it.',
  subtree: 'An item in a tree together with everything below it.',
  contiguous: 'Side by side, with no gaps.',
  memoization:
    'Saving the result of a function call so the same call can reuse it instead of recomputing.',
  'np-hard':
    'A group of problems with no known fast method that works for every input. Fast methods only approximate.',
  'adjacency list': 'For each item in a graph, a list of the items it connects to.',
  dependency: 'Something that must happen before another thing can happen.',
  prerequisite: 'Something you need to finish before you can start the next thing.',
  'path compression and rank':
    'Shorten the paths to each group’s leader, and join groups in a way that keeps those paths short.',
};
const terms = Object.keys(definitions).sort((a, b) => b.length - a.length);
const pattern = new RegExp(`\\b(${terms.join('|')})(s|es)?\\b`, 'gi');

const MARGIN = 8;
const GAP = 8;

// Place the tooltip with position: fixed so it is never clipped by a parent,
// then clamp it inside the viewport. Flip below the term when there is no room above.
function placeTooltip(trigger, tooltip) {
  const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
  const viewportHeight = window.innerHeight;
  const width = Math.min(290, viewportWidth - MARGIN * 2);
  tooltip.style.width = `${width}px`;
  const anchor = trigger.getClientRects()[0] || trigger.getBoundingClientRect();
  const height = tooltip.offsetHeight;
  const left = Math.min(Math.max(anchor.left, MARGIN), viewportWidth - width - MARGIN);
  const fitsAbove = anchor.top - GAP - height >= MARGIN;
  const fitsBelow = anchor.bottom + GAP + height <= viewportHeight - MARGIN;
  let top = fitsAbove || !fitsBelow ? anchor.top - GAP - height : anchor.bottom + GAP;
  top = Math.min(Math.max(top, MARGIN), Math.max(MARGIN, viewportHeight - height - MARGIN));
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function Term({ text, definition }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const id = useId();
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);
  const visible = clicked || hovered || focused;

  const place = useCallback(() => {
    if (triggerRef.current && tooltipRef.current) {
      placeTooltip(triggerRef.current, tooltipRef.current);
    }
  }, []);

  useLayoutEffect(() => {
    if (visible) place();
  }, [visible, place]);

  useEffect(() => {
    if (!visible) return undefined;
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [visible, place]);

  return (
    <span
      className="term-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        className="term-trigger"
        aria-describedby={id}
        aria-expanded={clicked}
        onClick={() => setClicked((value) => !value)}
        onFocus={(event) => {
          // Only keyboard focus opens the tooltip; a mouse click is handled by onClick.
          let keyboard = false;
          try {
            keyboard = event.target.matches(':focus-visible');
          } catch {
            keyboard = false;
          }
          setFocused(keyboard);
        }}
        onBlur={() => {
          setClicked(false);
          setFocused(false);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setClicked(false);
            setHovered(false);
            setFocused(false);
          }
        }}
      >
        {text}
      </button>
      <span
        ref={tooltipRef}
        id={id}
        role="tooltip"
        className={`term-tooltip ${visible ? 'term-tooltip-open' : ''}`}
      >
        {definition}
      </span>
    </span>
  );
}

const extraDefinitions = {
  'big-o':
    'A way to describe how the work grows as the input grows, ignoring small details. O(1): the same work at any size. O(log n): doubling the input adds about one step. O(n): double the input, double the work. O(n²): double the input, four times the work.',
};

// Explain a specific phrase that the automatic matcher would not pick up.
export function GlossaryTerm({ term, children }) {
  const definition = extraDefinitions[term] || definitions[term];
  if (!definition) return children;
  return <Term text={children} definition={definition} />;
}

// Underline each jargon term the first time it appears in a string, so a sentence is
// readable and not covered in underlines.
export default function ExplainTerms({ children }) {
  if (typeof children !== 'string') return children;
  const seen = new Set();
  return children.split(pattern).reduce((parts, part, index, all) => {
    if (!part) return parts;
    const key = part.toLowerCase();
    const definition = definitions[key];
    if (definition && index % 3 === 1 && !seen.has(key)) {
      seen.add(key);
      const suffix = all[index + 1] || '';
      parts.push(<Term key={index} text={part + suffix} definition={definition} />);
    } else if (index % 3 === 1) {
      parts.push(part + (all[index + 1] || ''));
    } else if (index % 3 !== 2) parts.push(part);
    return parts;
  }, []);
}
