export const codeExamplesA = {
  sorting: {
    main: {
      name: 'Merge sort',
      summary: 'Split the values, sort each half, then merge the ordered halves.',
      code: {
        cpp: `#include <algorithm>
#include <iterator>
#include <vector>

std::vector<int> mergeSort(const std::vector<int>& values) {
  if (values.size() < 2) return values;
  auto middle = values.begin() + values.size() / 2;
  auto left = mergeSort({values.begin(), middle});
  auto right = mergeSort({middle, values.end()});
  std::vector<int> result;
  result.reserve(values.size());
  std::merge(left.begin(), left.end(), right.begin(), right.end(),
             std::back_inserter(result));
  return result;
}`,
        python: `def merge_sort(values: list[int]) -> list[int]:
    if len(values) < 2:
        return values[:]
    middle = len(values) // 2
    left = merge_sort(values[:middle])
    right = merge_sort(values[middle:])
    result: list[int] = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]`,
        typescript: `function mergeSort(values: readonly number[]): number[] {
  if (values.length < 2) return [...values];
  const middle = Math.floor(values.length / 2);
  const left = mergeSort(values.slice(0, middle));
  const right = mergeSort(values.slice(middle));
  const result: number[] = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}`,
      },
    },
    bonus: {
      name: 'From scratch: in-place quicksort',
      summary: 'Partition an array yourself, then sort the two regions.',
      code: {
        cpp: `#include <algorithm>
#include <vector>

void quickSort(std::vector<int>& a, int lo, int hi) {
  if (lo >= hi) return;
  int pivot = a[hi], boundary = lo;
  for (int i = lo; i < hi; ++i)
    if (a[i] <= pivot) std::swap(a[i], a[boundary++]);
  std::swap(a[boundary], a[hi]);
  quickSort(a, lo, boundary - 1);
  quickSort(a, boundary + 1, hi);
}
// Call quickSort(a, 0, static_cast<int>(a.size()) - 1).`,
        python: `def quick_sort(a: list[int], lo: int, hi: int) -> None:
    if lo >= hi:
        return
    pivot, boundary = a[hi], lo
    for i in range(lo, hi):
        if a[i] <= pivot:
            a[i], a[boundary] = a[boundary], a[i]
            boundary += 1
    a[boundary], a[hi] = a[hi], a[boundary]
    quick_sort(a, lo, boundary - 1)
    quick_sort(a, boundary + 1, hi)
# Call quick_sort(a, 0, len(a) - 1).`,
        typescript: `function quickSort(a: number[], lo = 0, hi = a.length - 1): void {
  if (lo >= hi) return;
  const pivot = a[hi];
  let boundary = lo;
  for (let i = lo; i < hi; i++) {
    if (a[i] <= pivot) {
      [a[i], a[boundary]] = [a[boundary], a[i]];
      boundary++;
    }
  }
  [a[boundary], a[hi]] = [a[hi], a[boundary]];
  quickSort(a, lo, boundary - 1);
  quickSort(a, boundary + 1, hi);
}`,
      },
    },
  },
  searching: {
    main: {
      name: 'Binary search',
      summary: 'Discard half of an ordered range after each inspection.',
      code: {
        cpp: `#include <vector>

int binarySearch(const std::vector<int>& a, int target) {
  int lo = 0, hi = static_cast<int>(a.size()) - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
        python: `def binary_search(a: list[int], target: int) -> int:
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
        typescript: `function binarySearch(a: readonly number[], target: number): number {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === target) return mid;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
      },
    },
    bonus: {
      name: 'From scratch: lower bound',
      summary: 'Find the first position where a value could be inserted.',
      code: {
        cpp: `#include <vector>

int lowerBound(const std::vector<int>& a, int target) {
  int lo = 0, hi = static_cast<int>(a.size());
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
        python: `def lower_bound(a: list[int], target: int) -> int:
    lo, hi = 0, len(a)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
        typescript: `function lowerBound(a: readonly number[], target: number): number {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
      },
    },
  },
  'graph-traversal': {
    main: {
      name: 'Breadth-first search',
      summary: 'Use a queue to find the fewest edges from start to target.',
      code: {
        cpp: `#include <algorithm>
#include <queue>
#include <vector>

std::vector<int> shortestPath(const std::vector<std::vector<int>>& graph,
                              int start, int target) {
  std::vector<int> parent(graph.size(), -1);
  std::queue<int> ready;
  parent[start] = start;
  ready.push(start);
  while (!ready.empty() && parent[target] == -1) {
    int node = ready.front(); ready.pop();
    for (int next : graph[node]) if (parent[next] == -1) {
      parent[next] = node;
      ready.push(next);
    }
  }
  if (parent[target] == -1) return {};
  std::vector<int> path;
  for (int node = target; node != start; node = parent[node]) path.push_back(node);
  path.push_back(start);
  std::reverse(path.begin(), path.end());
  return path;
}`,
        python: `from collections import deque

def shortest_path(graph: list[list[int]], start: int, target: int) -> list[int]:
    parent = {start: start}
    ready = deque([start])
    while ready and target not in parent:
        node = ready.popleft()
        for neighbor in graph[node]:
            if neighbor not in parent:
                parent[neighbor] = node
                ready.append(neighbor)
    if target not in parent:
        return []
    path = [target]
    while path[-1] != start:
        path.append(parent[path[-1]])
    return path[::-1]`,
        typescript: `function shortestPath(graph: readonly number[][], start: number,
                      target: number): number[] {
  const parent = Array<number>(graph.length).fill(-1);
  const ready = [start];
  let head = 0;
  parent[start] = start;
  while (head < ready.length && parent[target] === -1) {
    const node = ready[head++];
    for (const next of graph[node]) if (parent[next] === -1) {
      parent[next] = node;
      ready.push(next);
    }
  }
  if (parent[target] === -1) return [];
  const path: number[] = [];
  for (let node = target; node !== start; node = parent[node]) path.push(node);
  path.push(start);
  return path.reverse();
}`,
      },
    },
    bonus: {
      name: 'From scratch: DFS with an array stack',
      summary: 'Push neighbors yourself to explore one branch at a time.',
      code: {
        cpp: `#include <vector>

std::vector<int> dfs(const std::vector<std::vector<int>>& graph, int start) {
  std::vector<int> stack{start}, order;
  std::vector<bool> seen(graph.size(), false);
  while (!stack.empty()) {
    int node = stack.back(); stack.pop_back();
    if (seen[node]) continue;
    seen[node] = true;
    order.push_back(node);
    for (int next : graph[node]) if (!seen[next]) stack.push_back(next);
  }
  return order;
}`,
        python: `def dfs(graph: list[list[int]], start: int) -> list[int]:
    stack, order = [start], []
    seen = [False] * len(graph)
    while stack:
        node = stack.pop()
        if seen[node]:
            continue
        seen[node] = True
        order.append(node)
        stack.extend(next_node for next_node in graph[node]
                     if not seen[next_node])
    return order`,
        typescript: `function dfs(graph: readonly number[][], start: number): number[] {
  const stack = [start], order: number[] = [];
  const seen = Array<boolean>(graph.length).fill(false);
  while (stack.length) {
    const node = stack.pop()!;
    if (seen[node]) continue;
    seen[node] = true;
    order.push(node);
    for (const next of graph[node]) if (!seen[next]) stack.push(next);
  }
  return order;
}`,
      },
    },
  },
  stacks: {
    main: {
      name: 'Monotonic stack: next warmer day',
      summary: 'Keep unresolved indices; a warmer value resolves them in one pass.',
      code: {
        cpp: `#include <vector>

std::vector<int> daysUntilWarmer(const std::vector<int>& temp) {
  std::vector<int> answer(temp.size(), 0), stack;
  for (int day = 0; day < static_cast<int>(temp.size()); ++day) {
    while (!stack.empty() && temp[day] > temp[stack.back()]) {
      int previous = stack.back(); stack.pop_back();
      answer[previous] = day - previous;
    }
    stack.push_back(day);
  }
  return answer;
}`,
        python: `def days_until_warmer(temp: list[int]) -> list[int]:
    answer = [0] * len(temp)
    stack: list[int] = []
    for day, value in enumerate(temp):
        while stack and value > temp[stack[-1]]:
            previous = stack.pop()
            answer[previous] = day - previous
        stack.append(day)
    return answer`,
        typescript: `function daysUntilWarmer(temp: readonly number[]): number[] {
  const answer = Array<number>(temp.length).fill(0);
  const stack: number[] = [];
  for (let day = 0; day < temp.length; day++) {
    while (stack.length && temp[day] > temp[stack[stack.length - 1]]) {
      const previous = stack.pop()!;
      answer[previous] = day - previous;
    }
    stack.push(day);
  }
  return answer;
}`,
      },
    },
    bonus: {
      name: 'From scratch: array-backed stack',
      summary: 'Expose push, pop, and peek using an array as storage.',
      code: {
        cpp: `#include <optional>
#include <utility>
#include <vector>

template<class T> class ArrayStack {
  std::vector<T> data;
public:
  void push(T value) { data.push_back(std::move(value)); }
  std::optional<T> pop() {
    if (data.empty()) return std::nullopt;
    T value = std::move(data.back());
    data.pop_back();
    return value;
  }
  const T* peek() const { return data.empty() ? nullptr : &data.back(); }
};`,
        python: `from typing import Generic, TypeVar

T = TypeVar("T")

class ArrayStack(Generic[T]):
    def __init__(self) -> None:
        self._data: list[T] = []

    def push(self, value: T) -> None:
        self._data.append(value)

    def pop(self) -> T:
        if not self._data:
            raise IndexError("empty stack")
        return self._data.pop()

    def peek(self) -> T:
        if not self._data:
            raise IndexError("empty stack")
        return self._data[-1]`,
        typescript: `class ArrayStack<T> {
  private readonly data: T[] = [];
  push(value: T): void { this.data.push(value); }
  pop(): T | undefined { return this.data.pop(); }
  peek(): T | undefined { return this.data.at(-1); }
  get size(): number { return this.data.length; }
}`,
      },
    },
  },
};
