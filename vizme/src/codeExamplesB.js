export const codeExamplesB = {
  tries: {
    main: {
      name: 'Trie insert, word search, and prefix search',
      summary:
        'Words share letter paths. A whole word must end on a marked node; a prefix only needs the path to exist.',
      code: {
        cpp: `#include <memory>
#include <string_view>
#include <unordered_map>

class Trie {
  struct Node {
    std::unordered_map<char, std::unique_ptr<Node>> child;
    bool terminal = false;
  };
  Node root;
public:
  void insert(std::string_view word) {
    Node* node = &root;
    for (char ch : word) {
      auto& next = node->child[ch];
      if (!next) next = std::make_unique<Node>();
      node = next.get();
    }
    node->terminal = true;
  }
  // Follow one edge per character; nullptr means the path does not exist.
  const Node* walk(std::string_view text) const {
    const Node* node = &root;
    for (char ch : text) {
      auto it = node->child.find(ch);
      if (it == node->child.end()) return nullptr;
      node = it->second.get();
    }
    return node;
  }
  // A whole word must end on a node marked as the end of a word.
  bool search(std::string_view word) const {
    const Node* node = walk(word);
    return node != nullptr && node->terminal;
  }
  // A prefix only needs the path to exist.
  bool startsWith(std::string_view prefix) const { return walk(prefix) != nullptr; }
};`,
        python: `from __future__ import annotations
from dataclasses import dataclass, field

@dataclass
class Node:
    children: dict[str, Node] = field(default_factory=dict)
    terminal: bool = False

class Trie:
    def __init__(self) -> None:
        self.root = Node()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = Node()
            node = node.children[ch]
        node.terminal = True

    def _walk(self, text: str) -> Node | None:
        # Follow one edge per character; None means the path does not exist.
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word: str) -> bool:
        # A whole word must end on a node marked as the end of a word.
        node = self._walk(word)
        return node is not None and node.terminal

    def starts_with(self, prefix: str) -> bool:
        # A prefix only needs the path to exist.
        return self._walk(prefix) is not None`,
        typescript: `class TrieNode {
  readonly children = new Map<string, TrieNode>();
  terminal = false;
}
class Trie {
  private readonly root = new TrieNode();
  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch)!;
    }
    node.terminal = true;
  }
  // Follow one edge per character; null means the path does not exist.
  private walk(text: string): TrieNode | null {
    let node = this.root;
    for (const ch of text) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }
  // A whole word must end on a node marked as the end of a word.
  search(word: string): boolean {
    return this.walk(word)?.terminal ?? false;
  }
  // A prefix only needs the path to exist.
  startsWith(prefix: string): boolean {
    return this.walk(prefix) !== null;
  }
}`,
      },
    },
    bonus: {
      name: 'From scratch: array-backed lowercase trie',
      summary: 'Replace child maps with fixed 26-way arrays for lowercase a–z.',
      code: {
        cpp: `#include <array>
#include <string_view>
#include <vector>

class LowercaseTrie {
  std::vector<std::array<int, 26>> next{{}}; // 0 means absent
public:
  void insert(std::string_view word) {
    int node = 0;
    for (char ch : word) {
      int edge = ch - 'a'; // input is lowercase a–z
      if (next[node][edge] == 0) {
        next[node][edge] = static_cast<int>(next.size());
        next.push_back({});
      }
      node = next[node][edge];
    }
  }
  bool hasPrefix(std::string_view word) const {
    int node = 0;
    for (char ch : word) {
      node = next[node][ch - 'a'];
      if (node == 0) return false;
    }
    return true;
  }
};`,
        python: `class LowercaseTrie:
    def __init__(self) -> None:
        self.next: list[list[int]] = [[0] * 26]

    def insert(self, word: str) -> None:
        node = 0
        for ch in word:  # lowercase a-z only
            edge = ord(ch) - ord("a")
            if self.next[node][edge] == 0:
                self.next[node][edge] = len(self.next)
                self.next.append([0] * 26)
            node = self.next[node][edge]

    def has_prefix(self, prefix: str) -> bool:
        node = 0
        for ch in prefix:
            node = self.next[node][ord(ch) - ord("a")]
            if node == 0:
                return False
        return True`,
        typescript: `class LowercaseTrie {
  private readonly next: number[][] = [Array(26).fill(0)];
  insert(word: string): void {
    let node = 0;
    for (const ch of word) { // lowercase a-z only
      const edge = ch.charCodeAt(0) - 97;
      if (this.next[node][edge] === 0) {
        this.next[node][edge] = this.next.length;
        this.next.push(Array(26).fill(0));
      }
      node = this.next[node][edge];
    }
  }
  hasPrefix(prefix: string): boolean {
    let node = 0;
    for (const ch of prefix) {
      node = this.next[node][ch.charCodeAt(0) - 97];
      if (node === 0) return false;
    }
    return true;
  }
}`,
      },
    },
  },
  'hash-tables': {
    main: {
      name: 'Two Sum with a hash map',
      summary: 'Remember each seen value so its complement can be found in one lookup.',
      code: {
        cpp: `#include <optional>
#include <unordered_map>
#include <utility>
#include <vector>

std::optional<std::pair<int, int>> twoSum(const std::vector<int>& a,
                                           int target) {
  std::unordered_map<int, int> seen;
  for (int i = 0; i < static_cast<int>(a.size()); ++i) {
    if (auto it = seen.find(target - a[i]); it != seen.end())
      return std::pair{it->second, i};
    seen[a[i]] = i;
  }
  return std::nullopt;
}`,
        python: `def two_sum(values: list[int], target: int) -> tuple[int, int] | None:
    seen: dict[int, int] = {}
    for index, value in enumerate(values):
        other = target - value
        if other in seen:
            return seen[other], index
        seen[value] = index
    return None`,
        typescript: `function twoSum(values: readonly number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();
  for (let index = 0; index < values.length; index++) {
    const other = seen.get(target - values[index]);
    if (other !== undefined) return [other, index];
    seen.set(values[index], index);
  }
  return null;
}`,
      },
    },
    bonus: {
      name: 'From scratch: chained integer hash set',
      summary: 'Hash into array buckets; check keys inside a bucket to handle collisions.',
      code: {
        cpp: `#include <algorithm>
#include <vector>

class IntHashSet {
  std::vector<std::vector<int>> buckets;
  int slot(int key) const {
    int size = static_cast<int>(buckets.size());
    return (key % size + size) % size;
  }
public:
  explicit IntHashSet(int capacity = 101) : buckets(capacity) {}
  bool contains(int key) const {
    const auto& bucket = buckets[slot(key)];
    return std::find(bucket.begin(), bucket.end(), key) != bucket.end();
  }
  void add(int key) {
    if (!contains(key)) buckets[slot(key)].push_back(key);
  }
};`,
        python: `class IntHashSet:
    def __init__(self, capacity: int = 101) -> None:
        self.buckets: list[list[int]] = [[] for _ in range(capacity)]

    def contains(self, key: int) -> bool:
        slot = key % len(self.buckets)
        return key in self.buckets[slot]

    def add(self, key: int) -> None:
        if not self.contains(key):
            self.buckets[key % len(self.buckets)].append(key)`,
        typescript: `class IntHashSet {
  private readonly buckets: number[][];
  constructor(capacity = 101) {
    this.buckets = Array.from({ length: capacity }, () => []);
  }
  private slot(key: number): number {
    const size = this.buckets.length;
    return ((key % size) + size) % size;
  }
  contains(key: number): boolean {
    return this.buckets[this.slot(key)].includes(key);
  }
  add(key: number): void {
    if (!this.contains(key)) this.buckets[this.slot(key)].push(key);
  }
}`,
      },
    },
  },
  arrays: {
    main: {
      name: 'Fixed-size sliding window',
      summary: 'Add the entering value and remove the leaving value in constant time.',
      code: {
        cpp: `#include <numeric>
#include <stdexcept>
#include <vector>

int maxWindowSum(const std::vector<int>& a, int width) {
  if (width < 1 || width > static_cast<int>(a.size()))
    throw std::invalid_argument("invalid width");
  int sum = std::accumulate(a.begin(), a.begin() + width, 0);
  int best = sum;
  for (int right = width; right < static_cast<int>(a.size()); ++right) {
    sum += a[right] - a[right - width];
    if (sum > best) best = sum;
  }
  return best;
}`,
        python: `def max_window_sum(values: list[int], width: int) -> int:
    if width < 1 or width > len(values):
        raise ValueError("invalid width")
    current = sum(values[:width])
    best = current
    for right in range(width, len(values)):
        current += values[right] - values[right - width]
        best = max(best, current)
    return best`,
        typescript: `function maxWindowSum(values: readonly number[], width: number): number {
  if (!Number.isInteger(width) || width < 1 || width > values.length)
    throw new RangeError('invalid width');
  let current = 0;
  for (let i = 0; i < width; i++) current += values[i];
  let best = current;
  for (let right = width; right < values.length; right++) {
    current += values[right] - values[right - width];
    best = Math.max(best, current);
  }
  return best;
}`,
      },
    },
    bonus: {
      name: 'From scratch: opposite-end two pointers',
      summary: 'Walk a sorted array from both ends without a hash set.',
      code: {
        cpp: `#include <optional>
#include <utility>
#include <vector>

std::optional<std::pair<int, int>> pairSum(const std::vector<int>& sorted,
                                             int target) {
  int left = 0, right = static_cast<int>(sorted.size()) - 1;
  while (left < right) {
    int sum = sorted[left] + sorted[right];
    if (sum == target) return std::pair{left, right};
    if (sum < target) ++left;
    else --right;
  }
  return std::nullopt;
}`,
        python: `def pair_sum(sorted_values: list[int], target: int) -> tuple[int, int] | None:
    left, right = 0, len(sorted_values) - 1
    while left < right:
        total = sorted_values[left] + sorted_values[right]
        if total == target:
            return left, right
        if total < target:
            left += 1
        else:
            right -= 1
    return None`,
        typescript: `function pairSum(sorted: readonly number[], target: number): [number, number] | null {
  let left = 0, right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}`,
      },
    },
  },
  heaps: {
    main: {
      name: 'Keep the top K scores',
      summary: 'A K-item min heap keeps the weakest retained score at its root.',
      code: {
        cpp: `#include <algorithm>
#include <functional>
#include <queue>
#include <vector>

std::vector<int> topK(const std::vector<int>& scores, int k) {
  if (k <= 0) return {};
  std::priority_queue<int, std::vector<int>, std::greater<int>> heap;
  for (int score : scores) {
    if (static_cast<int>(heap.size()) < k) heap.push(score);
    else if (score > heap.top()) { heap.pop(); heap.push(score); }
  }
  std::vector<int> result;
  while (!heap.empty()) { result.push_back(heap.top()); heap.pop(); }
  std::reverse(result.begin(), result.end());
  return result;
}`,
        python: `from heapq import heappush, heapreplace

def top_k(scores: list[int], k: int) -> list[int]:
    if k <= 0:
        return []
    heap: list[int] = []
    for score in scores:
        if len(heap) < k:
            heappush(heap, score)
        elif score > heap[0]:
            heapreplace(heap, score)
    return sorted(heap, reverse=True)`,
        typescript: `function topK(scores: readonly number[], k: number): number[] {
  if (k <= 0) return [];
  const heap: number[] = [];
  const up = (child: number): void => {
    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);
      if (heap[parent] <= heap[child]) break;
      [heap[parent], heap[child]] = [heap[child], heap[parent]];
      child = parent;
    }
  };
  const down = (): void => {
    let parent = 0;
    while (2 * parent + 1 < heap.length) {
      const left = 2 * parent + 1, right = left + 1;
      const child = right < heap.length && heap[right] < heap[left] ? right : left;
      if (heap[parent] <= heap[child]) break;
      [heap[parent], heap[child]] = [heap[child], heap[parent]];
      parent = child;
    }
  };
  for (const score of scores) {
    if (heap.length < k) { heap.push(score); up(heap.length - 1); }
    else if (score > heap[0]) { heap[0] = score; down(); }
  }
  return [...heap].sort((a, b) => b - a);
}`,
      },
    },
    bonus: {
      name: 'From scratch: heapify an array',
      summary: 'Sift each parent downward to build a min heap without a heap library.',
      code: {
        cpp: `#include <algorithm>
#include <vector>

void heapify(std::vector<int>& a) {
  for (int root = static_cast<int>(a.size()) / 2 - 1; root >= 0; --root) {
    int parent = root;
    while (2 * parent + 1 < static_cast<int>(a.size())) {
      int child = 2 * parent + 1;
      if (child + 1 < static_cast<int>(a.size()) && a[child + 1] < a[child]) ++child;
      if (a[parent] <= a[child]) break;
      std::swap(a[parent], a[child]);
      parent = child;
    }
  }
}`,
        python: `def heapify(values: list[int]) -> None:
    for root in range(len(values) // 2 - 1, -1, -1):
        parent = root
        while 2 * parent + 1 < len(values):
            child = 2 * parent + 1
            if child + 1 < len(values) and values[child + 1] < values[child]:
                child += 1
            if values[parent] <= values[child]:
                break
            values[parent], values[child] = values[child], values[parent]
            parent = child`,
        typescript: `function heapify(values: number[]): void {
  for (let root = Math.floor(values.length / 2) - 1; root >= 0; root--) {
    let parent = root;
    while (2 * parent + 1 < values.length) {
      const left = 2 * parent + 1, right = left + 1;
      const child = right < values.length && values[right] < values[left]
        ? right : left;
      if (values[parent] <= values[child]) break;
      [values[parent], values[child]] = [values[child], values[parent]];
      parent = child;
    }
  }
}`,
      },
    },
  },
};
