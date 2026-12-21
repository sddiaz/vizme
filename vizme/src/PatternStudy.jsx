import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { LessonDeepDive, LessonIntro } from './LessonGuide';
import { patternDefaults, patternTrace } from './patternLessons';
import { ChoiceChips, InputPanel, ListInput, parseNumbers, useCursorGoal } from './StudyControls';

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// The plain-English goal shown next to the cursor over the visualization.
function goalFor(id, input) {
  if (id === 'dynamic-programming')
    return `Count the ways to climb ${input} steps. Press → to fill in the next step.`;
  if (id === 'grid-dp')
    return `Count the routes across a ${input[0]} × ${input[1]} grid. Press → to fill the next square.`;
  if (id === 'backtracking')
    return `List every group you can make from ${input.join(', ')}. Press → for the next choice.`;
  if (id === 'greedy')
    return 'Find the best day to buy and to sell. Press → to check the next day.';
  if (id === 'intervals') return 'Merge overlapping time slots. Press → to place the next slot.';
  return 'Find the number without a pair. Press → to combine the next number.';
}

// One sentence that says what the input box changes.
const inputNotes = {
  'dynamic-programming': 'Pick a taller or shorter staircase. The steps on the left start over.',
  'grid-dp': 'Pick a different grid size. The squares on the left start over.',
  backtracking: 'Type up to four numbers and press Use this. The groups are listed from scratch.',
  greedy: 'Type your own daily prices and press Use this. The days on the left start over.',
  intervals: 'Type your own time slots and press Use this. They are sorted, then merged.',
  'bit-manipulation':
    'Type your own list and press Use this. Every number but one should appear twice.',
};

function parseIntervals(text) {
  const pairs = text
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  if (pairs.length < 2 || pairs.length > 6) return { error: 'Enter 2 to 6 time slots.' };
  const value = [];
  for (const pair of pairs) {
    const match = pair.match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})$/);
    if (!match) return { error: `“${pair}” should look like 1-3.` };
    const [start, end] = [Number(match[1]), Number(match[2])];
    if (end < start) return { error: `In ${pair}, the end comes before the start.` };
    value.push([start, end]);
  }
  return { value };
}

// The "try your own input" control for each pattern lesson.
function PatternInput({ id, input, onChange }) {
  if (id === 'dynamic-programming')
    return (
      <ChoiceChips
        label="STEPS IN THE STAIRCASE"
        options={range(2, 10)}
        value={input}
        onChange={onChange}
      />
    );
  if (id === 'grid-dp')
    return (
      <>
        <ChoiceChips
          label="ROWS"
          options={range(2, 5)}
          value={input[0]}
          onChange={(rows) => onChange([rows, input[1]])}
        />
        <ChoiceChips
          label="COLUMNS"
          options={range(2, 5)}
          value={input[1]}
          onChange={(cols) => onChange([input[0], cols])}
        />
      </>
    );
  if (id === 'backtracking')
    return (
      <ListInput
        label="NUMBERS TO CHOOSE FROM"
        value={input.join(', ')}
        parse={(text) => {
          const result = parseNumbers(text, { min: 0, max: 99, minCount: 1, maxCount: 4 });
          if (result.value && new Set(result.value).size !== result.value.length)
            return { error: 'Use different numbers, so every group is distinct.' };
          return result;
        }}
        onApply={onChange}
        hint="Add a fourth number and count the groups: does it double?"
      />
    );
  if (id === 'greedy')
    return (
      <ListInput
        label="DAILY PRICES"
        value={input.join(', ')}
        parse={(text) => parseNumbers(text, { min: 1, max: 99, minCount: 2, maxCount: 9 })}
        onApply={onChange}
        hint="Try prices that only fall, like 9, 7, 4: what is the best profit then?"
      />
    );
  if (id === 'intervals')
    return (
      <ListInput
        label="TIME SLOTS (START-END)"
        value={input.map(([start, end]) => `${start}-${end}`).join(', ')}
        parse={parseIntervals}
        onApply={onChange}
        hint="Slots can be in any order. Try two that only touch, like 1-3, 3-5."
      />
    );
  return (
    <ListInput
      label="NUMBERS"
      value={input.join(', ')}
      parse={(text) => parseNumbers(text, { min: 0, max: 15, minCount: 3, maxCount: 9 })}
      onApply={onChange}
      hint="Pair every number but one, like 7, 3, 7. Then try two numbers without pairs."
    />
  );
}

export default function PatternStudy({ topic }) {
  const [input, setInput] = useState(patternDefaults[topic.id]);
  const trace = useMemo(() => patternTrace(topic.id, input), [topic.id, input]);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = trace[Math.min(stepIndex, trace.length - 1)];
  function changeInput(value) {
    setPlaying(false);
    setStepIndex(0);
    setInput(value);
  }
  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(
      () =>
        setStepIndex((i) => {
          if (i >= trace.length - 1) {
            setPlaying(false);
            return i;
          }
          return i + 1;
        }),
      900,
    );
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);
  const goal = useCursorGoal(goalFor(topic.id, input));
  return (
    <main id="top" className="workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> INTERACTIVE STUDY <span className="eyebrow-dot">•</span>{' '}
        INTERVIEW PATTERNS
      </div>
      <div className="masthead-row">
        <div>
          <h1>{topic.name}</h1>
          <p className="lede">
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms>
          </p>
        </div>
      </div>
      <LessonIntro topicId={topic.id} />
      <div className="work-grid">
        <section className="stage-panel" aria-label={`${topic.name} visualization`}>
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> {topic.name.toUpperCase()}
            </span>
            <span>
              STEP {stepIndex} / {trace.length - 1}
            </span>
          </div>
          <div className="paper-stage pattern-stage" {...goal.handlers}>
            {goal.overlay}
            {step.heading && <span className="pattern-heading">{step.heading}</span>}
            {topic.id === 'backtracking' && <span className="pattern-heading">CURRENT GROUP</span>}
            <div
              className={`pattern-cells ${topic.id === 'grid-dp' ? 'pattern-grid' : ''}`}
              style={
                step.columns
                  ? { gridTemplateColumns: `repeat(${step.columns}, minmax(50px, 100px))` }
                  : undefined
              }
              aria-label="Current values"
            >
              {step.cells.length ? (
                step.cells.map((value, index) => (
                  <div
                    key={index}
                    className={`pattern-cell ${index === step.active ? 'pattern-cell-active' : ''} ${index === step.marked ? 'pattern-cell-marked' : ''}`}
                  >
                    <strong>{value ?? '·'}</strong>
                    {step.labels && <span>{step.labels[index]}</span>}
                    {index === step.marked && <span className="pattern-tag">BUY</span>}
                  </div>
                ))
              ) : (
                <p className="pattern-empty">Empty group</p>
              )}
            </div>
            {step.recorded && (
              <div className="pattern-recorded">
                <span className="pattern-heading">SAVED SO FAR ({step.recorded.length})</span>
                <p>{step.recorded.join('  ') || 'None yet'}</p>
              </div>
            )}
          </div>
          <div className="stage-toolbar">
            <div className="transport" aria-label="Playback controls">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex(0);
                }}
                aria-label="Restart trace"
              >
                ↺
              </button>
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => i - 1);
                }}
                aria-label="Previous step"
              >
                ←
              </button>
              <button
                className="play-button"
                type="button"
                onClick={() => {
                  if (stepIndex === trace.length - 1) setStepIndex(0);
                  setPlaying((p) => !p);
                }}
              >
                {playing ? 'Pause' : 'Play'} <span>{playing ? 'Ⅱ' : '▶'}</span>
              </button>
              <button
                type="button"
                disabled={stepIndex === trace.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => i + 1);
                }}
                aria-label="Next step"
              >
                →
              </button>
            </div>
            <label className="timeline-label">
              TRACE{' '}
              <input
                type="range"
                min="0"
                max={trace.length - 1}
                value={stepIndex}
                onChange={(e) => {
                  setPlaying(false);
                  setStepIndex(Number(e.target.value));
                }}
                aria-label="Trace step"
              />
            </label>
          </div>
        </section>
        <aside className="notes-panel">
          <div className="notes-head">
            <span>HOW IT WORKS</span>
          </div>
          <span className="note-kicker">THE IDEA</span>
          <h2>
            <ExplainTerms>{topic.idea}</ExplainTerms>
          </h2>
          <p className="step-detail" aria-live="polite">
            {step.detail}
          </p>
          <div className="study-controls">
            <InputPanel note={inputNotes[topic.id]}>
              <PatternInput id={topic.id} input={input} onChange={changeInput} />
            </InputPanel>
          </div>
        </aside>
      </div>
      <LessonDeepDive topicId={topic.id} />
      <details className="sorting-reference">
        <summary>
          More ways to use this <span>EXPLORE ↗</span>
        </summary>
        <div className="method-list">
          {topic.methods.map(([name, description]) => (
            <div className="method-row" key={name}>
              <strong>{name}</strong>
              <span>{description}</span>
            </div>
          ))}
        </div>
      </details>
      <CodeWorkbook topicId={topic.id} />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
      </footer>
    </main>
  );
}
