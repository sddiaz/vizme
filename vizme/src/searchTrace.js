export const catalogValues = [2, 4, 6, 9, 13, 16, 20, 23, 27];
export const catalogTarget = 20;

// What a learner has ruled out after opening some cards of a sorted list.
export function evaluateGuesses(values, target, guesses) {
  const eliminated = new Set();
  let found = null;
  for (const index of guesses) {
    if (values[index] === target) found = index;
    else if (values[index] < target) for (let i = 0; i <= index; i += 1) eliminated.add(i);
    else for (let i = index; i < values.length; i += 1) eliminated.add(i);
  }
  const remaining = values.map((_, index) => index).filter((index) => !eliminated.has(index));
  return { eliminated, found, remaining };
}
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
  record(
    null,
    `Find ${target}. Every card is face down: the computer only learns a value by opening its card.`,
  );
  if (method === 'linear') {
    for (let index = 0; index < values.length; index += 1) {
      comparisons += 1;
      record(index, `Open card ${index + 1}: it holds ${values[index]}.`, values[index] === target);
      if (values[index] === target) return steps;
      eliminated.add(index);
      record(null, `${values[index]} is not ${target}. Move on to the next card.`);
    }
  } else {
    let left = 0;
    let right = values.length - 1;
    while (left <= right) {
      const middle = Math.floor((left + right) / 2);
      comparisons += 1;
      record(
        middle,
        `Cards ${left + 1}–${right + 1} could still hold ${target}. Open the middle one, card ${middle + 1}: it holds ${values[middle]}.`,
        values[middle] === target,
      );
      if (values[middle] === target) return steps;
      if (values[middle] < target) {
        for (let index = left; index <= middle; index += 1) eliminated.add(index);
        left = middle + 1;
        record(
          null,
          `${target} is larger than ${values[middle]}. The cards are sorted, so card ${middle + 1} and every card to its left are too small. Rule them out.`,
        );
      } else {
        for (let index = middle; index <= right; index += 1) eliminated.add(index);
        right = middle - 1;
        record(
          null,
          `${target} is smaller than ${values[middle]}. The cards are sorted, so card ${middle + 1} and every card to its right are too big. Rule them out.`,
        );
      }
    }
  }
  record(null, `No cards are left that could hold ${target}, so it is not in the list.`);
  return steps;
}
