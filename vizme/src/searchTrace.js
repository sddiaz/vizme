export const catalogValues = [2, 4, 6, 9, 13, 16, 20, 23, 27];
export const catalogTarget = 20;
export function createSearchTrace(
  method = 'binary',
  values = catalogValues,
  target = catalogTarget,
) {
  if (!['linear', 'binary'].includes(method)) throw new Error('Unknown search method');
  if (method === 'binary' && values.some((value, index) => index > 0 && value < values[index - 1]))
    throw new Error('Binary search needs ordered values');
  const eliminated = new Set();
  const steps = [];
  let comparisons = 0;
  const record = (active, detail, found = false) =>
    steps.push({ active, eliminated: [...eliminated], comparisons, detail, found });
  record(null, `Find ${target} in the ordered catalog.`);
  if (method === 'linear') {
    for (let index = 0; index < values.length; index += 1) {
      comparisons += 1;
      record(
        index,
        `Inspect position ${index + 1}: it contains ${values[index]}.`,
        values[index] === target,
      );
      if (values[index] === target) return steps;
      eliminated.add(index);
      record(null, `${values[index]} is not the target; continue to the next position.`);
    }
  } else {
    let left = 0;
    let right = values.length - 1;
    while (left <= right) {
      const middle = Math.floor((left + right) / 2);
      comparisons += 1;
      record(
        middle,
        `Inspect the middle of positions ${left + 1}–${right + 1}: ${values[middle]}.`,
        values[middle] === target,
      );
      if (values[middle] === target) return steps;
      if (values[middle] < target) {
        for (let index = left; index <= middle; index += 1) eliminated.add(index);
        left = middle + 1;
        record(null, `${target} is larger; every value through ${values[middle]} is ruled out.`);
      } else {
        for (let index = middle; index <= right; index += 1) eliminated.add(index);
        right = middle - 1;
        record(
          null,
          `${target} is smaller; every value from ${values[middle]} onward is ruled out.`,
        );
      }
    }
  }
  record(null, `${target} is not in the catalog.`);
  return steps;
}
