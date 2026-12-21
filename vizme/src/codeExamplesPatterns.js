export const codeExamplesPatterns = {
  'dynamic-programming': {
    main: {
      name: 'Climbing stairs',
      summary: 'Add the ways to reach the previous two steps.',
      code: {
        cpp: `int climbStairs(int n) {\n  int a = 1, b = 1;\n  for (int i = 2; i <= n; ++i) { int next = a + b; a = b; b = next; }\n  return b;\n}`,
        python: `def climb_stairs(n: int) -> int:\n    a, b = 1, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b`,
        typescript: `function climbStairs(n: number): number {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n  return b;\n}`,
      },
    },
  },
  'grid-dp': {
    main: {
      name: 'Unique paths',
      summary: 'Add the number of ways from above and from the left.',
      code: {
        cpp: `#include <vector>\nint uniquePaths(int rows, int cols) {\n  if (rows <= 0 || cols <= 0) return 0;\n  std::vector<int> ways(cols, 1);\n  for (int row = 1; row < rows; ++row)\n    for (int col = 1; col < cols; ++col) ways[col] += ways[col - 1];\n  return ways.back();\n}`,
        python: `def unique_paths(rows: int, cols: int) -> int:\n    if rows <= 0 or cols <= 0:\n        return 0\n    ways = [1] * cols\n    for _ in range(1, rows):\n        for col in range(1, cols):\n            ways[col] += ways[col - 1]\n    return ways[-1]`,
        typescript: `function uniquePaths(rows: number, cols: number): number {\n  if (rows <= 0 || cols <= 0) return 0;\n  const ways = Array<number>(cols).fill(1);\n  for (let row = 1; row < rows; row++)\n    for (let col = 1; col < cols; col++) ways[col] += ways[col - 1];\n  return ways[cols - 1];\n}`,
      },
    },
  },
  backtracking: {
    main: {
      name: 'Subsets',
      summary: 'Make a choice, explore, and undo it before the next choice.',
      code: {
        cpp: `#include <vector>\nstd::vector<std::vector<int>> subsets(const std::vector<int>& a) {\n  std::vector<std::vector<int>> result; std::vector<int> current;\n  auto visit = [&](auto&& self, int i) -> void {\n    if (i == static_cast<int>(a.size())) { result.push_back(current); return; }\n    current.push_back(a[i]); self(self, i + 1); current.pop_back();\n    self(self, i + 1);\n  };\n  visit(visit, 0); return result;\n}`,
        python: `def subsets(values: list[int]) -> list[list[int]]:\n    result: list[list[int]] = []\n    current: list[int] = []\n    def visit(i: int) -> None:\n        if i == len(values):\n            result.append(current.copy())\n            return\n        current.append(values[i])\n        visit(i + 1)\n        current.pop()\n        visit(i + 1)\n    visit(0)\n    return result`,
        typescript: `function subsets(values: readonly number[]): number[][] {\n  const result: number[][] = [], current: number[] = [];\n  function visit(i: number): void {\n    if (i === values.length) { result.push([...current]); return; }\n    current.push(values[i]); visit(i + 1); current.pop();\n    visit(i + 1);\n  }\n  visit(0); return result;\n}`,
      },
    },
  },
  greedy: {
    main: {
      name: 'Best time to buy and sell stock',
      summary: 'Track the lowest earlier price and the best profit.',
      code: {
        cpp: `#include <algorithm>\n#include <limits>\n#include <vector>\nint maxProfit(const std::vector<int>& prices) {\n  int lowest = std::numeric_limits<int>::max(), best = 0;\n  for (int price : prices) { lowest = std::min(lowest, price); best = std::max(best, price - lowest); }\n  return best;\n}`,
        python: `def max_profit(prices: list[int]) -> int:\n    lowest = float('inf')\n    best = 0\n    for price in prices:\n        lowest = min(lowest, price)\n        best = max(best, price - lowest)\n    return int(best)`,
        typescript: `function maxProfit(prices: readonly number[]): number {\n  let lowest = Infinity, best = 0;\n  for (const price of prices) {\n    lowest = Math.min(lowest, price);\n    best = Math.max(best, price - lowest);\n  }\n  return best;\n}`,
      },
    },
  },
  intervals: {
    main: {
      name: 'Merge intervals',
      summary: 'Sort by start, then join each overlapping range.',
      code: {
        cpp: `#include <algorithm>\n#include <array>\n#include <vector>\nstd::vector<std::array<int, 2>> mergeIntervals(std::vector<std::array<int, 2>> intervals) {\n  std::sort(intervals.begin(), intervals.end());\n  std::vector<std::array<int, 2>> result;\n  for (auto range : intervals) {\n    if (!result.empty() && range[0] <= result.back()[1])\n      result.back()[1] = std::max(result.back()[1], range[1]);\n    else result.push_back(range);\n  }\n  return result;\n}`,
        python: `def merge_intervals(intervals: list[tuple[int, int]]) -> list[list[int]]:\n    result: list[list[int]] = []\n    for start, end in sorted(intervals):\n        if result and start <= result[-1][1]:\n            result[-1][1] = max(result[-1][1], end)\n        else:\n            result.append([start, end])\n    return result`,
        typescript: `function mergeIntervals(intervals: ReadonlyArray<readonly [number, number]>): [number, number][] {\n  const result: [number, number][] = [];\n  for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {\n    const last = result.at(-1);\n    if (last && start <= last[1]) last[1] = Math.max(last[1], end);\n    else result.push([start, end]);\n  }\n  return result;\n}`,
      },
    },
  },
  'bit-manipulation': {
    main: {
      name: 'Single number',
      summary: 'XOR matching pairs away to leave the unpaired value.',
      code: {
        cpp: `#include <vector>\nint singleNumber(const std::vector<int>& values) {\n  int result = 0;\n  for (int value : values) result ^= value;\n  return result;\n}`,
        python: `def single_number(values: list[int]) -> int:\n    result = 0\n    for value in values:\n        result ^= value\n    return result`,
        typescript: `function singleNumber(values: readonly number[]): number {\n  let result = 0;\n  for (const value of values) result ^= value;\n  return result; // JavaScript bitwise operations use signed 32-bit integers\n}`,
      },
    },
  },
};
