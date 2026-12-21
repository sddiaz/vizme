const source = [['NeetCode 150', 'https://neetcode.io/practice/practice/neetcode150']];
export const patternLessons = {
  'dynamic-programming': {
    id: 'dynamic-programming',
    name: 'Dynamic programming',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['dp', '1d', 'climbing stairs', 'memoization'],
    problem:
      'How many different ways can you climb a staircase, taking one or two steps at a time?',
    context:
      'To reach step 6, your last move came from step 5 or step 4, so count the ways to reach those two steps and add them. Saving each answer so you never work it out twice is called dynamic programming.',
    idea: 'Ways to reach a step = ways to reach the previous step + ways to reach the one before it.',
    methods: [
      ['One-dimensional DP', 'Save answers to smaller problems in a row.'],
      ['Memoization', 'Save answers as a recursive solution finds them.'],
      ['Two-dimensional DP', 'Use a table when an answer depends on two changing positions.'],
    ],
    sources: source,
  },
  'grid-dp': {
    id: 'grid-dp',
    name: 'Grid dynamic programming',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['dp', '2d', 'grid', 'unique paths', '3d'],
    problem: 'How many different routes lead from one corner of a grid to the opposite corner?',
    context:
      'Start in the top-left square and move only right or down, like walking city blocks, until you reach the bottom-right square. Count every different route.',
    idea: 'Each square can be reached from above or from the left. Add those counts.',
    methods: [
      ['Two-dimensional DP', 'Store an answer for each row and column.'],
      ['Space optimization', 'Keep only the previous row when older rows are no longer needed.'],
      [
        'Three-dimensional DP',
        'Add another table dimension when another changing choice affects the answer.',
      ],
    ],
    sources: source,
  },
  backtracking: {
    id: 'backtracking',
    name: 'Backtracking',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['recursion', 'subsets', 'combinations', 'permutations'],
    problem: 'How do you list every possible way to pick items from a set?',
    context:
      'Given the numbers 1, 2, and 3, list every group you can make by keeping or leaving out each number, including the empty group. Backtracking builds one group by making a choice, then undoes the choice to try the other option.',
    idea: 'Choose an item, explore what follows, then undo the choice and try another.',
    methods: [
      ['Subsets', 'Choose whether to include each item.'],
      ['Permutations', 'Try each unused item in the next position.'],
      ['Constraint search', 'Stop exploring a choice as soon as it breaks a rule.'],
    ],
    sources: source,
  },
  greedy: {
    id: 'greedy',
    name: 'Greedy algorithms',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['greedy', 'stock', 'best time', 'maximum profit'],
    problem: 'Given a list of daily stock prices, which day is best to buy and which to sell?',
    context:
      'You may buy on one day and sell on a later day. Find the largest profit possible. A greedy method commits to the best choice at each step and never revisits it.',
    idea: 'Keep the cheapest price seen so far. Check today’s profit before moving on.',
    methods: [
      ['One-pass decisions', 'Keep only what earlier choices need for the next decision.'],
      [
        'Prove the choice',
        'Explain why taking the best available option cannot hurt the final answer.',
      ],
    ],
    sources: source,
  },
  intervals: {
    id: 'intervals',
    name: 'Intervals',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['interval', 'merge', 'overlap', 'schedule'],
    problem: 'How do you combine overlapping time slots into as few blocks as possible?',
    context:
      'A restaurant has reservations from 1 to 3 and from 2 to 6. They overlap, so together they fill one block, 1 to 6. Given every reservation, find the fewest blocks that cover the same times.',
    idea: 'Sort by start time. Extend the current block when the next one overlaps.',
    methods: [
      ['Merge intervals', 'Join overlapping ranges.'],
      ['Meeting rooms', 'Track when ongoing meetings end.'],
      ['Remove overlaps', 'Choose intervals by end time to leave space for later ones.'],
    ],
    sources: source,
  },
  'bit-manipulation': {
    id: 'bit-manipulation',
    name: 'Bit manipulation',
    type: 'Pattern',
    status: 'Interactive study',
    tags: ['binary', 'bits', 'xor', 'single number', 'mask'],
    problem:
      'In a list where every number appears twice except one, how do you find the odd one out?',
    context:
      'In 4, 1, 2, 1, 2, the number 4 has no partner. XOR is an operation on the bits (the 0s and 1s) of a number, and it cancels out numbers that match. Combining every number with XOR leaves only the one without a pair.',
    idea: 'XOR cancels matching numbers. Combine every number to reveal the one without a pair.',
    methods: [
      ['XOR', 'Matching bits cancel when XOR is applied twice.'],
      ['Bit masks', 'Turn individual on/off choices into bits of a number.'],
      ['Count bits', 'Inspect the bits set to 1 in a number.'],
    ],
    sources: source,
  },
};
// Default inputs for each pattern lesson. The learner can replace them on the page.
export const patternDefaults = {
  'dynamic-programming': 6,
  'grid-dp': [3, 3],
  backtracking: [1, 2, 3],
  greedy: [7, 1, 5, 3, 6, 4],
  intervals: [
    [8, 10],
    [1, 3],
    [9, 12],
    [2, 6],
  ],
  'bit-manipulation': [4, 1, 2, 1, 2],
};

const bits = (n, width = 4) => n.toString(2).padStart(width, '0');

export function patternTrace(id, input = patternDefaults[id]) {
  if (id === 'dynamic-programming') {
    const n = input;
    const a = [1, 1];
    const labels = (count) => Array.from({ length: count }, (_, i) => `STEP ${i}`);
    const steps = [
      {
        cells: [...a],
        labels: labels(2),
        active: 1,
        detail:
          'Base cases: there is 1 way to be at the start (step 0) and 1 way to reach step 1 (one small step).',
      },
    ];
    for (let i = 2; i <= n; i++) {
      a[i] = a[i - 1] + a[i - 2];
      steps.push({
        cells: [...a],
        labels: labels(i + 1),
        active: i,
        detail: `Step ${i}: your last move came from step ${i - 1} (${a[i - 1]} ways) or step ${i - 2} (${a[i - 2]} ways). ${a[i - 1]} + ${a[i - 2]} = ${a[i]}.`,
      });
    }
    steps.push({
      ...steps[steps.length - 1],
      active: n,
      detail: `There are ${a[n]} ways to climb ${n} steps. Each answer was worked out once and reused.`,
    });
    return steps;
  }
  if (id === 'grid-dp') {
    const [rows, cols] = input;
    const a = Array(rows * cols).fill(null);
    const steps = [
      {
        cells: [...a],
        columns: cols,
        active: -1,
        detail: `A ${rows} × ${cols} grid. Each square will hold the number of routes from the top-left square to it.`,
      },
    ];
    for (let i = 0; i < rows * cols; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const above = r > 0 ? a[i - cols] : 0;
      const left = c > 0 ? a[i - 1] : 0;
      a[i] = i === 0 ? 1 : above + left;
      const why =
        i === 0
          ? 'This is the start, so there is exactly 1 way to be here.'
          : r === 0
            ? 'Top row: the only way here is moving right, so 1 route.'
            : c === 0
              ? 'Left column: the only way here is moving down, so 1 route.'
              : `${above} routes arrive from above + ${left} from the left = ${a[i]}.`;
      steps.push({
        cells: [...a],
        columns: cols,
        active: i,
        detail: `Row ${r + 1}, column ${c + 1}: ${why}`,
      });
    }
    steps.push({
      ...steps[steps.length - 1],
      detail: `The bottom-right square holds ${a[a.length - 1]}: that many different routes cross the grid.`,
    });
    return steps;
  }
  if (id === 'backtracking') {
    const values = input;
    const chosen = [];
    const recorded = [];
    const steps = [];
    const push = (active, detail) =>
      steps.push({
        cells: [...chosen],
        active,
        detail,
        recorded: recorded.map((subset) => `[${subset.join(', ')}]`),
      });
    push(-1, `Start with an empty group. For each number, try keeping it, then try skipping it.`);
    function visit(i) {
      if (i === values.length) {
        recorded.push([...chosen]);
        push(-1, `Every number has been decided. Save a copy: [${chosen.join(', ')}].`);
        return;
      }
      chosen.push(values[i]);
      push(chosen.length - 1, `Keep ${values[i]} and move on to the next number.`);
      visit(i + 1);
      chosen.pop();
      push(-1, `Undo: take ${values[i]} back out, then try the branch that skips it.`);
      visit(i + 1);
    }
    visit(0);
    push(
      -1,
      `Done: ${recorded.length} groups, which is 2 choices for each of ${values.length} numbers.`,
    );
    return steps;
  }
  if (id === 'greedy') {
    const prices = input;
    let min = Infinity;
    let best = 0;
    let buyDay = -1;
    return prices.map((price, i) => {
      const lowestBefore = min;
      const profit = price - lowestBefore;
      const improved = profit > best;
      best = Math.max(best, profit);
      if (price < min) {
        min = price;
        buyDay = i;
      }
      return {
        cells: prices,
        labels: prices.map((_, day) => `DAY ${day + 1}`),
        active: i,
        marked: buyDay,
        best,
        detail:
          i === 0
            ? `Day 1: price ${price}. There is nothing to sell yet, so this is simply the cheapest price so far.`
            : price < lowestBefore
              ? `Day ${i + 1}: price ${price} is the cheapest so far, so it becomes the best day to buy. Selling today would not earn anything. Best profit: ${best}.`
              : `Day ${i + 1}: price ${price}. Buying at the cheapest earlier price (${lowestBefore}) and selling today earns ${profit}. ${improved ? 'That is a new best profit.' : `The best profit stays ${best}.`}`,
      };
    });
  }
  if (id === 'intervals') {
    const sorted = [...input].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const out = [];
    const label = (pair) => `${pair[0]}–${pair[1]}`;
    const steps = [
      {
        cells: sorted.map(label),
        active: -1,
        detail: `First, sort by start time: ${sorted.map(label).join(', ')}. Now overlapping slots sit next to each other.`,
        heading: 'SORTED SLOTS',
      },
    ];
    sorted.forEach((pair) => {
      const last = out.at(-1);
      const overlaps = last && pair[0] <= last[1];
      if (overlaps) last[1] = Math.max(last[1], pair[1]);
      else out.push([...pair]);
      steps.push({
        cells: out.map(label),
        active: out.length - 1,
        heading: 'MERGED BLOCKS',
        detail: overlaps
          ? `${label(pair)} starts at ${pair[0]}, before the current block ends, so they overlap. Stretch the block to ${label(out.at(-1))}.`
          : `${label(pair)} starts after the current block ends, so it begins a new block.`,
      });
    });
    return steps;
  }
  const values = input;
  const width = Math.max(4, ...values.map((value) => value.toString(2).length));
  let result = 0;
  const steps = values.map((value, i) => {
    const before = result;
    result ^= value;
    return {
      cells: values,
      labels: values.map((v) => bits(v, width)),
      active: i,
      detail: `XOR ${value}: ${bits(before, width)} ⊕ ${bits(value, width)} = ${bits(result, width)}. The running result is ${result}.`,
    };
  });
  const counts = values.reduce((map, v) => map.set(v, (map.get(v) || 0) + 1), new Map());
  const unpaired = [...counts].filter(([, count]) => count % 2 === 1).map(([v]) => v);
  steps.push({
    ...steps[steps.length - 1],
    active: -1,
    detail:
      unpaired.length === 1
        ? `Every number with a partner cancelled out, leaving ${result}: the number without a pair.`
        : `The result is ${result}. This trick needs exactly one number without a pair; this list has ${unpaired.length}, so the result mixes their bits.`,
  });
  return steps;
}
