const source = [['NeetCode 150', 'https://neetcode.io/practice/practice/neetcode150']];
export const patternLessons = {
  'dynamic-programming': {
    id: 'dynamic-programming',
    name: 'Dynamic programming',
    type: 'Algorithm pattern',
    status: 'Interactive study',
    tags: ['dp', '1d', 'climbing stairs', 'memoization'],
    problem: 'How many different ways can you climb a staircase, taking one or two steps at a time?',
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
    type: 'Algorithm pattern',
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
    type: 'Algorithm pattern',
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
    type: 'Algorithm pattern',
    status: 'Interactive study',
    tags: ['greedy', 'stock', 'best time', 'maximum profit'],
    problem: 'Given a list of daily stock prices, which day is best to buy and which to sell?',
    context:
      'You may buy on one day and sell on a later day. Find the largest profit possible. A greedy method makes the best choice it can at each step without looking back.',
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
    type: 'Algorithm pattern',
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
    type: 'Algorithm pattern',
    status: 'Interactive study',
    tags: ['binary', 'bits', 'xor', 'single number', 'mask'],
    problem: 'In a list where every number appears twice except one, how do you find the odd one out?',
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
export function patternTrace(id) {
  if (id === 'dynamic-programming') {
    const a = [1, 1];
    const steps = [
      {
        cells: [...a],
        active: 1,
        detail: 'There is one way to stay at the start and one way to reach step 1.',
      },
    ];
    for (let i = 2; i <= 6; i++) {
      a[i] = a[i - 1] + a[i - 2];
      steps.push({
        cells: [...a],
        active: i,
        detail: `Step ${i}: ${a[i - 1]} ways from the previous step + ${a[i - 2]} from two steps back = ${a[i]}.`,
      });
    }
    return steps;
  }
  if (id === 'grid-dp') {
    const a = Array(9).fill(null);
    const steps = [
      {
        cells: [...a],
        active: -1,
        detail: 'Fill each square using the squares above and to the left.',
      },
    ];
    for (let i = 0; i < 9; i++) {
      a[i] = i === 0 ? 1 : (i >= 3 ? a[i - 3] : 0) + (i % 3 ? a[i - 1] : 0);
      steps.push({
        cells: [...a],
        active: i,
        detail: `Square ${Math.floor(i / 3) + 1}, ${(i % 3) + 1}: ${a[i]} way${a[i] === 1 ? '' : 's'} to reach it.`,
      });
    }
    return steps;
  }
  if (id === 'backtracking') {
    const a = [1, 2, 3],
      chosen = [],
      steps = [];
    function visit(i) {
      if (i === a.length) {
        steps.push({ cells: [...chosen], active: -1, detail: `Record [${chosen.join(', ')}].` });
        return;
      }
      chosen.push(a[i]);
      steps.push({ cells: [...chosen], active: chosen.length - 1, detail: `Choose ${a[i]}.` });
      visit(i + 1);
      chosen.pop();
      steps.push({ cells: [...chosen], active: -1, detail: `Undo ${a[i]}, then try without it.` });
      visit(i + 1);
    }
    visit(0);
    return steps;
  }
  if (id === 'greedy') {
    const prices = [7, 1, 5, 3, 6, 4];
    let min = Infinity,
      best = 0;
    return prices.map((price, i) => {
      best = Math.max(best, price - min);
      min = Math.min(min, price);
      return {
        cells: prices,
        active: i,
        detail: `Day ${i + 1}: price ${price}. Lowest so far: ${min}; best profit: ${best}.`,
      };
    });
  }
  if (id === 'intervals') {
    const input = [
        [1, 3],
        [2, 6],
        [8, 10],
        [9, 12],
      ],
      out = [];
    return input.map((v, i) => {
      const last = out.at(-1);
      if (last && v[0] <= last[1]) last[1] = Math.max(last[1], v[1]);
      else out.push([...v]);
      return {
        cells: out.map((x) => `${x[0]}–${x[1]}`),
        active: out.length - 1,
        detail: `Add ${v[0]}–${v[1]}. ${last && v[0] <= last[1] ? 'It overlaps, so extend the current block.' : 'It starts a new block.'}`,
      };
    });
  }
  const values = [4, 1, 2, 1, 2];
  let result = 0;
  return values.map((value, i) => {
    result ^= value;
    return {
      cells: values,
      active: i,
      detail: `XOR ${value}. The running result is ${result}.${i === values.length - 1 ? ' That number has no pair.' : ''}`,
    };
  });
}
