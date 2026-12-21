import React, { useEffect, useRef, useState } from 'react';

// A short, plain-English goal that follows the mouse while it is over the
// visualization. On touch screens (no hover) the goal is shown as a line of text
// instead. Spread `handlers` onto the stage element and render `overlay` inside it.
export function useCursorGoal(text) {
  const labelRef = useRef(null);
  const handlers = {
    onPointerMove(event) {
      const label = labelRef.current;
      if (!label || event.pointerType !== 'mouse') return;
      const box = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const width = label.offsetWidth;
      const height = label.offsetHeight;
      const left = Math.max(8, Math.min(x + 18, box.width - width - 8));
      const top = y + 22 + height > box.height - 8 ? Math.max(8, y - height - 14) : y + 22;
      label.style.transform = `translate(${left}px, ${top}px)`;
      label.classList.add('is-visible');
    },
    onPointerLeave() {
      labelRef.current?.classList.remove('is-visible');
    },
  };
  const overlay = (
    <>
      <p className="stage-goal">
        <span>GOAL</span> {text}
      </p>
      <span ref={labelRef} className="cursor-goal" aria-hidden="true">
        {text}
      </span>
    </>
  );
  return { handlers, overlay };
}

// Switch between doing it yourself (the default) and watching it step by step.
export function ModeSwitch({ mode, onChange, labels = ['Try it yourself', 'Show me how'] }) {
  return (
    <div className="mode-switch" role="group" aria-label="Lesson mode">
      {['try', 'watch'].map((value, index) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => onChange(value)}
        >
          {labels[index]}
        </button>
      ))}
    </div>
  );
}

// A labelled box for "change the example" controls, so they never appear without context.
export function InputPanel({ title = 'Change the example', note, children }) {
  return (
    <section className="input-panel" aria-label={title}>
      <h3>{title}</h3>
      {note && <p>{note}</p>}
      {children}
    </section>
  );
}

// A small row of choices, such as which value to search for.
export function ChoiceChips({ label, options, value, onChange }) {
  return (
    <div className="choice-chips">
      <span className="choice-label">{label}</span>
      <div role="group" aria-label={label}>
        {options.map((option) => {
          const [optionValue, optionLabel] = Array.isArray(option) ? option : [option, option];
          return (
            <button
              key={optionValue}
              type="button"
              aria-pressed={value === optionValue}
              onClick={() => onChange(optionValue)}
            >
              {optionLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Let the learner type their own input, such as "4, 7, 2, 9". The value is only
// applied when it is valid, so the visualization never breaks mid-edit.
export function ListInput({ label, value, onApply, parse, hint }) {
  const [text, setText] = useState(value);
  const [error, setError] = useState('');
  useEffect(() => setText(value), [value]);
  function apply(event) {
    event.preventDefault();
    const result = parse(text);
    if (result.error) {
      setError(result.error);
      return;
    }
    setError('');
    onApply(result.value);
  }
  return (
    <form className="list-input" onSubmit={apply}>
      <label>
        <span className="choice-label">{label}</span>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-invalid={Boolean(error)}
          spellCheck={false}
        />
      </label>
      <button type="submit">Use this</button>
      <p className={error ? 'list-input-error' : 'list-input-hint'} aria-live="polite">
        {error || hint}
      </p>
    </form>
  );
}

// Parse "4, 7, 2" into whole numbers with limits on count and size.
export function parseNumbers(text, { min = 0, max = 99, minCount = 1, maxCount = 9 } = {}) {
  const parts = text
    .split(/[\s,]+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < minCount || parts.length > maxCount)
    return { error: `Enter between ${minCount} and ${maxCount} numbers.` };
  const numbers = parts.map(Number);
  if (numbers.some((number) => !Number.isInteger(number) || number < min || number > max))
    return { error: `Use whole numbers from ${min} to ${max}.` };
  return { value: numbers };
}
