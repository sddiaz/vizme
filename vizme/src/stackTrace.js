export const temperatures = [72, 69, 75, 71, 76, 70];
export function createMonotonicStackTrace(values = temperatures) {
  const stack = [];
  const answers = new Array(values.length).fill(null);
  const steps = [];
  const record = (current, detail) =>
    steps.push({ current, stack: [...stack], answers: [...answers], detail });
  record(
    null,
    'We need the next warmer day for each reading. The stack holds days still waiting for an answer.',
  );
  values.forEach((value, index) => {
    record(
      index,
      `Inspect day ${index + 1}: ${value}°. Compare it with the most recent unresolved day.`,
    );
    while (stack.length && value > values[stack[stack.length - 1]]) {
      const previous = stack.pop();
      answers[previous] = index - previous;
      record(
        index,
        `${value}° is warmer than day ${previous + 1} (${values[previous]}°). Its answer is ${index - previous} ${index - previous === 1 ? 'day' : 'days'}.`,
      );
    }
    stack.push(index);
    record(index, `Day ${index + 1} waits on the stack for a warmer reading.`);
  });
  record(
    null,
    `The remaining ${stack.length} ${stack.length === 1 ? 'day has' : 'days have'} no warmer day ahead.`,
  );
  return steps;
}
