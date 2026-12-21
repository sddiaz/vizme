export const sortingCode = {
  bubble: {
    name: 'Bubble sort',
    summary: 'Swap adjacent values until no swaps are needed.',
    code: {
      cpp: `#include <algorithm>\n#include <vector>\n\nvoid bubbleSort(std::vector<int>& a) {\n  for (int end = static_cast<int>(a.size()) - 1; end > 0; --end) {\n    bool swapped = false;\n    for (int i = 0; i < end; ++i)\n      if (a[i] > a[i + 1]) { std::swap(a[i], a[i + 1]); swapped = true; }\n    if (!swapped) break;\n  }\n}`,
      python: `def bubble_sort(a: list[int]) -> None:\n    for end in range(len(a) - 1, 0, -1):\n        swapped = False\n        for i in range(end):\n            if a[i] > a[i + 1]:\n                a[i], a[i + 1] = a[i + 1], a[i]\n                swapped = True\n        if not swapped:\n            break`,
      typescript: `function bubbleSort(a: number[]): void {\n  for (let end = a.length - 1; end > 0; end--) {\n    let swapped = false;\n    for (let i = 0; i < end; i++) {\n      if (a[i] > a[i + 1]) {\n        [a[i], a[i + 1]] = [a[i + 1], a[i]];\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n}`,
    },
  },
  selection: {
    name: 'Selection sort',
    summary: 'Find the smallest remaining value and move it into position.',
    code: {
      cpp: `#include <algorithm>\n#include <vector>\n\nvoid selectionSort(std::vector<int>& a) {\n  for (int i = 0; i < static_cast<int>(a.size()); ++i) {\n    int smallest = i;\n    for (int j = i + 1; j < static_cast<int>(a.size()); ++j)\n      if (a[j] < a[smallest]) smallest = j;\n    std::swap(a[i], a[smallest]);\n  }\n}`,
      python: `def selection_sort(a: list[int]) -> None:\n    for i in range(len(a)):\n        smallest = i\n        for j in range(i + 1, len(a)):\n            if a[j] < a[smallest]:\n                smallest = j\n        a[i], a[smallest] = a[smallest], a[i]`,
      typescript: `function selectionSort(a: number[]): void {\n  for (let i = 0; i < a.length; i++) {\n    let smallest = i;\n    for (let j = i + 1; j < a.length; j++)\n      if (a[j] < a[smallest]) smallest = j;\n    [a[i], a[smallest]] = [a[smallest], a[i]];\n  }\n}`,
    },
  },
  insertion: {
    name: 'Insertion sort',
    summary: 'Insert each value into the sorted portion to its left.',
    code: {
      cpp: `#include <vector>\n\nvoid insertionSort(std::vector<int>& a) {\n  for (int i = 1; i < static_cast<int>(a.size()); ++i) {\n    int value = a[i], j = i - 1;\n    while (j >= 0 && a[j] > value) { a[j + 1] = a[j]; --j; }\n    a[j + 1] = value;\n  }\n}`,
      python: `def insertion_sort(a: list[int]) -> None:\n    for i in range(1, len(a)):\n        value, j = a[i], i - 1\n        while j >= 0 and a[j] > value:\n            a[j + 1] = a[j]\n            j -= 1\n        a[j + 1] = value`,
      typescript: `function insertionSort(a: number[]): void {\n  for (let i = 1; i < a.length; i++) {\n    const value = a[i];\n    let j = i - 1;\n    while (j >= 0 && a[j] > value) { a[j + 1] = a[j]; j--; }\n    a[j + 1] = value;\n  }\n}`,
    },
  },
  heap: {
    name: 'Heap sort',
    summary: 'Build a max heap, then move its largest item to the end.',
    code: {
      cpp: `#include <algorithm>
#include <vector>
void heapSort(std::vector<int>& a) {
  std::make_heap(a.begin(), a.end());
  std::sort_heap(a.begin(), a.end());
}`,
      python: `from heapq import heapify, heappop

def heap_sort(values: list[int]) -> list[int]:
    heap = values.copy()
    heapify(heap)
    return [heappop(heap) for _ in range(len(heap))]`,
      typescript: `function heapSort(a: number[]): void {
  const sift = (root: number, end: number): void => {
    while (2 * root + 1 < end) {
      let child = 2 * root + 1;
      if (child + 1 < end && a[child + 1] > a[child]) child++;
      if (a[root] >= a[child]) return;
      [a[root], a[child]] = [a[child], a[root]];
      root = child;
    }
  };
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) sift(i, a.length);
  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    sift(0, end);
  }
}`,
    },
  },
  counting: {
    name: 'Counting sort',
    summary: 'Count each nonnegative integer, then write them in order.',
    code: {
      cpp: `#include <algorithm>
#include <vector>
std::vector<int> countingSort(const std::vector<int>& a) {
  if (a.empty()) return {};
  std::vector<int> count(*std::max_element(a.begin(), a.end()) + 1, 0), out;
  for (int value : a) ++count[value]; // nonnegative integers
  for (int value = 0; value < static_cast<int>(count.size()); ++value)
    for (int n = 0; n < count[value]; ++n) out.push_back(value);
  return out;
}`,
      python: `def counting_sort(values: list[int]) -> list[int]:
    if not values:
        return []
    counts = [0] * (max(values) + 1)
    for value in values:  # nonnegative integers
        counts[value] += 1
    return [value for value, count in enumerate(counts) for _ in range(count)]`,
      typescript: `function countingSort(values: readonly number[]): number[] {
  if (!values.length) return [];
  const counts = Array<number>(Math.max(...values) + 1).fill(0);
  for (const value of values) counts[value]++; // nonnegative integers
  const result: number[] = [];
  for (let value = 0; value < counts.length; value++)
    for (let n = 0; n < counts[value]; n++) result.push(value);
  return result;
}`,
    },
  },
  radix: {
    name: 'Radix sort',
    summary: 'Sort by each digit, preserving the order within each digit bucket.',
    code: {
      cpp: `#include <algorithm>
#include <vector>
std::vector<int> radixSort(std::vector<int> a) {
  if (a.empty()) return a;
  const int maximum = *std::max_element(a.begin(), a.end());
  for (long long place = 1; maximum / place > 0; place *= 10) {
    std::vector<std::vector<int>> buckets(10);
    for (int value : a) buckets[(value / place) % 10].push_back(value);
    a.clear();
    for (const auto& bucket : buckets) a.insert(a.end(), bucket.begin(), bucket.end());
  }
  return a; // nonnegative integers
}`,
      python: `def radix_sort(values: list[int]) -> list[int]:
    result = values.copy()
    place = 1
    while result and max(result) // place:
        buckets: list[list[int]] = [[] for _ in range(10)]
        for value in result:  # nonnegative integers
            buckets[(value // place) % 10].append(value)
        result = [value for bucket in buckets for value in bucket]
        place *= 10
    return result`,
      typescript: `function radixSort(values: readonly number[]): number[] {
  let result = [...values], place = 1;
  const maximum = Math.max(0, ...result);
  while (Math.floor(maximum / place) > 0) {
    const buckets: number[][] = Array.from({length: 10}, () => []);
    for (const value of result) buckets[Math.floor(value / place) % 10].push(value);
    result = buckets.flat();
    place *= 10;
  }
  return result; // nonnegative integers
}`,
    },
  },
};
