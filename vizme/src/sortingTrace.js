export const sortingAlgorithms = [
  {
    id: 'bubble',
    name: 'Bubble sort',
    rule: 'Compare neighbors. Move the larger value right.',
    code: [
      'repeat passes over the array',
      '  compare adjacent values',
      '  swap if left > right',
      '  stop when no swaps remain',
    ],
  },
  {
    id: 'selection',
    name: 'Selection sort',
    rule: 'Find the smallest remaining value.',
    code: [
      'for each unsorted position',
      '  find the smallest remaining value',
      '  swap it into this position',
      '  continue with the next position',
    ],
  },
  {
    id: 'insertion',
    name: 'Insertion sort',
    rule: 'Insert each value into an ordered prefix.',
    code: [
      'for each new value',
      '  compare with the ordered prefix',
      '  shift larger values right',
      '  insert into the open position',
    ],
  },
  {
    id: 'merge',
    name: 'Merge sort',
    rule: 'Sort each half, then merge them.',
    code: [
      'divide the range in half',
      '  sort each half recursively',
      '  compare their front values',
      '  write the smaller into output',
    ],
  },
  {
    id: 'quick',
    name: 'Quick sort',
    rule: 'Partition around a pivot.',
    code: [
      'choose a pivot',
      '  compare each value with it',
      '  place smaller values to the left',
      '  recurse on both sides',
    ],
  },
  {
    id: 'heap',
    name: 'Heap sort',
    rule: 'Repeatedly remove the largest value.',
    code: [
      'build a max heap',
      '  compare parent and children',
      '  swap the largest to the root',
      '  move root to the sorted end',
    ],
  },
  {
    id: 'counting',
    name: 'Counting sort',
    rule: 'Count each value, then write them in order.',
    code: [
      'count each integer value',
      '  scan counts from low to high',
      '  write each value its count times',
      '  finish when all counts are used',
    ],
  },
  {
    id: 'radix',
    name: 'Radix sort',
    rule: 'Order digits from least to most significant.',
    code: [
      'start with the ones digit',
      '  place values in digit buckets',
      '  collect buckets in order',
      '  repeat for each higher digit',
    ],
  },
];

export function createSortingTrace(input, algorithmId = 'bubble') {
  if (!sortingAlgorithms.some((item) => item.id === algorithmId))
    throw new Error(`Unknown sorting algorithm: ${algorithmId}`);
  if (input.some((value) => !Number.isInteger(value) || value < 0 || value > 999))
    throw new Error('Use nonnegative integers up to 999.');
  const values = [...input];
  const steps = [];
  let comparisons = 0;
  let moves = 0;
  let settled = [];
  const record = (detail, active = [], line = 0) =>
    steps.push({
      values: [...values],
      active: [...active],
      settled: [...settled],
      comparisons,
      moves,
      line,
      detail,
    });
  const compare = (left, right, detail, line = 1) => {
    comparisons += 1;
    record(detail, [left, right], line);
  };
  const swap = (left, right, detail, line = 2) => {
    [values[left], values[right]] = [values[right], values[left]];
    moves += 1;
    record(detail, [left, right], line);
  };
  const write = (index, value, detail, line = 3) => {
    values[index] = value;
    moves += 1;
    record(detail, [index], line);
  };
  record('Begin with the values in their current order.');
  const length = values.length;

  if (algorithmId === 'bubble') {
    for (let pass = 0; pass < length; pass += 1) {
      let changed = false;
      for (let index = 0; index < length - pass - 1; index += 1) {
        compare(index, index + 1, `Compare ${values[index]} and ${values[index + 1]}.`, 1);
        if (values[index] > values[index + 1]) {
          swap(
            index,
            index + 1,
            `The left value was larger, so swap ${values[index + 1]} and ${values[index]}.`,
            2,
          );
          changed = true;
        }
      }
      settled = [...settled, length - pass - 1];
      record(`Pass ${pass + 1} is complete. The largest remaining value is now fixed.`, [], 3);
      if (!changed) break;
    }
  }

  if (algorithmId === 'selection') {
    for (let start = 0; start < length; start += 1) {
      let minimum = start;
      for (let index = start + 1; index < length; index += 1) {
        compare(
          minimum,
          index,
          `Compare ${values[index]} with the smallest candidate, ${values[minimum]}.`,
          1,
        );
        if (values[index] < values[minimum]) minimum = index;
      }
      if (minimum !== start)
        swap(start, minimum, `Place ${values[start]} at position ${start + 1}.`, 2);
      settled = [...settled, start];
      record(`Position ${start + 1} now has the smallest remaining value.`, [], 3);
    }
  }

  if (algorithmId === 'insertion') {
    if (length) settled = [0];
    for (let index = 1; index < length; index += 1) {
      const key = values[index];
      let position = index - 1;
      while (position >= 0) {
        compare(
          position,
          position + 1,
          `Compare ${key} with ${values[position]} in the ordered prefix.`,
          1,
        );
        if (values[position] <= key) break;
        write(
          position + 1,
          values[position],
          `Shift ${values[position]} right to make room for ${key}.`,
          2,
        );
        position -= 1;
      }
      write(position + 1, key, `Insert ${key} into its position.`, 3);
      settled = values.map((_, place) => place).filter((place) => place <= index);
      record(`The first ${index + 1} values are ordered.`, [], 3);
    }
  }

  if (algorithmId === 'merge') {
    const mergeRange = (start, end) => {
      if (end - start <= 1) return;
      const middle = Math.floor((start + end) / 2);
      record(`Divide positions ${start + 1}–${end} into two ranges.`, [], 0);
      mergeRange(start, middle);
      mergeRange(middle, end);
      const left = values.slice(start, middle);
      const right = values.slice(middle, end);
      let li = 0;
      let ri = 0;
      let target = start;
      while (li < left.length && ri < right.length) {
        compare(
          start + li,
          middle + ri,
          `Compare the front values ${left[li]} and ${right[ri]}.`,
          2,
        );
        const next = left[li] <= right[ri] ? left[li++] : right[ri++];
        write(target++, next, `Write ${next} into the merged range.`, 3);
      }
      while (li < left.length) {
        const next = left[li++];
        write(target++, next, `Copy remaining value ${next}.`, 3);
      }
      while (ri < right.length) {
        const next = right[ri++];
        write(target++, next, `Copy remaining value ${next}.`, 3);
      }
    };
    mergeRange(0, length);
  }

  if (algorithmId === 'quick') {
    const partition = (start, end) => {
      if (start > end) return;
      if (start === end) {
        settled = [...settled, start];
        return;
      }
      const pivot = values[end];
      record(`Use ${pivot} as the pivot for positions ${start + 1}–${end + 1}.`, [end], 0);
      let boundary = start;
      for (let index = start; index < end; index += 1) {
        compare(index, end, `Compare ${values[index]} with pivot ${pivot}.`, 1);
        if (values[index] < pivot) {
          if (index !== boundary)
            swap(index, boundary, `Move ${values[boundary]} to the left partition.`, 2);
          boundary += 1;
        }
      }
      if (boundary !== end) swap(boundary, end, `Place pivot ${pivot} between the partitions.`, 2);
      settled = [...settled, boundary];
      record(`Pivot ${pivot} is in its final position.`, [], 2);
      partition(start, boundary - 1);
      partition(boundary + 1, end);
    };
    partition(0, length - 1);
  }

  if (algorithmId === 'heap') {
    const siftDown = (root, size) => {
      while (true) {
        const left = root * 2 + 1;
        const right = left + 1;
        if (left >= size) return;
        let largest = root;
        compare(root, left, `Compare parent ${values[root]} with left child ${values[left]}.`, 1);
        if (values[left] > values[largest]) largest = left;
        if (right < size) {
          compare(
            largest,
            right,
            `Compare the larger candidate with right child ${values[right]}.`,
            1,
          );
          if (values[right] > values[largest]) largest = right;
        }
        if (largest === root) return;
        swap(
          root,
          largest,
          `Restore the max-heap: move ${values[root]} above ${values[largest]}.`,
          2,
        );
        root = largest;
      }
    };
    for (let index = Math.floor(length / 2) - 1; index >= 0; index -= 1) siftDown(index, length);
    record('The largest value is now at the heap root.', [0], 0);
    for (let end = length - 1; end > 0; end -= 1) {
      swap(0, end, `Move the heap maximum, ${values[end]}, to its final position.`, 3);
      settled = [...settled, end];
      siftDown(0, end);
    }
  }

  if (algorithmId === 'counting') {
    if (length) {
      const counts = new Array(Math.max(...values) + 1).fill(0);
      values.forEach((value, index) => {
        counts[value] += 1;
        record(`Count one occurrence of ${value}.`, [index], 0);
      });
      let index = 0;
      counts.forEach((count, value) => {
        for (let repeat = 0; repeat < count; repeat += 1)
          write(index++, value, `Write ${value}; its count tells us how many copies remain.`, 2);
      });
    }
  }

  if (algorithmId === 'radix') {
    const maximum = length ? Math.max(...values) : 0;
    for (let place = 1; place <= maximum; place *= 10) {
      const buckets = Array.from({ length: 10 }, () => []);
      values.forEach((value, index) => {
        const digit = Math.floor(value / place) % 10;
        buckets[digit].push(value);
        record(`Place ${value} in digit bucket ${digit}.`, [index], 1);
      });
      let index = 0;
      buckets.forEach((bucket, digit) =>
        bucket.forEach((value) =>
          write(index++, value, `Collect ${value} from digit bucket ${digit}.`, 2),
        ),
      );
      record(
        `The values are ordered by the ${place === 1 ? 'ones' : place === 10 ? 'tens' : 'hundreds'} digit.`,
        [],
        3,
      );
    }
  }

  settled = values.map((_, index) => index);
  record('Every value is in order.', [], 3);
  return steps;
}

export const bubbleCode = sortingAlgorithms[0].code;
export const createBubbleTrace = (input) => createSortingTrace(input, 'bubble');
