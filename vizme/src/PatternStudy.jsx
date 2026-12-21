import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { patternTrace } from './patternLessons';

export default function PatternStudy({ topic }) {
  const trace = useMemo(() => patternTrace(topic.id), [topic.id]);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = trace[stepIndex];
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
          <div className="paper-stage pattern-stage">
            <div
              className={`pattern-cells ${topic.id === 'grid-dp' ? 'pattern-grid' : ''}`}
              aria-label="Current values"
            >
              {step.cells.length ? (
                step.cells.map((value, index) => (
                  <div
                    key={index}
                    className={`pattern-cell ${index === step.active ? 'pattern-cell-active' : ''}`}
                  >
                    <strong>{value ?? '·'}</strong>
                    {topic.id === 'dynamic-programming' && <span>STEP {index}</span>}
                  </div>
                ))
              ) : (
                <p>Nothing chosen yet.</p>
              )}
            </div>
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
          <div className="structure-explain">
            <strong>Try it</strong>
            <p>
              Use the arrows to follow each decision. Change the code below to test another input.
            </p>
          </div>
        </aside>
      </div>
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
