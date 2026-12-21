import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { topics } from './topicCatalog';
import { temperatures, createMonotonicStackTrace } from './stackTrace';
const topic = topics.find((item) => item.id === 'stacks');

function StackStudy() {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createMonotonicStackTrace(), []);
  const step = trace[stepIndex];
  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(
      () =>
        setStepIndex((index) => {
          if (index >= trace.length - 1) {
            setPlaying(false);
            return index;
          }
          return index + 1;
        }),
      950,
    );
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);
  return (
    <main id="top" className="workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> FIELD NOTE 004 <span className="eyebrow-dot">•</span>{' '}
        MONOTONIC STACK
      </div>
      <div className="masthead-row">
        <div>
          <h1>Stacks & queues</h1>
          <p className="lede">
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms> Here, for
            each day in a forecast, find how many days you must wait for a warmer one. A stack
            keeps track of the days still waiting.
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>04</span>
          <small>/ 20</small>
        </div>
      </div>
      <div className="work-grid">
        <section className="stage-panel" aria-label="Monotonic stack visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> NEXT GREATER VALUE / LIVE TRACE
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage stack-stage">
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 004</span>
              <span>WAITING DAYS</span>
            </div>
            <div className="stack-visual">
              <div className="stack-readings">
                {temperatures.map((value, index) => (
                  <div
                    key={index}
                    className={`stack-reading ${step.current === index ? 'stack-reading-active' : ''} ${step.answers[index] !== null ? 'stack-reading-resolved' : ''}`}
                  >
                    <span>DAY {String(index + 1).padStart(2, '0')}</span>
                    <strong>{value}°</strong>
                    <small>{step.answers[index] === null ? '—' : step.answers[index]}</small>
                  </div>
                ))}
              </div>
              <div className="stack-tray">
                <span>UNRESOLVED / TOP →</span>
                <div>
                  {step.stack.length ? (
                    step.stack.map((index) => (
                      <span key={index} className="stack-chip">
                        DAY {index + 1}
                        <strong>{temperatures[index]}°</strong>
                      </span>
                    ))
                  ) : (
                    <em>Empty</em>
                  )}
                </div>
              </div>
            </div>
            <div className="stage-caption">
              <span>FIG. 04</span>
              <span>One pass / each day enters and leaves once</span>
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
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => Math.max(0, i - 1));
                }}
                disabled={stepIndex === 0}
                aria-label="Previous step"
              >
                ←
              </button>
              <button
                className="play-button"
                type="button"
                onClick={() => {
                  if (stepIndex === trace.length - 1) setStepIndex(0);
                  setPlaying((value) => !value);
                }}
              >
                {playing ? 'Pause' : 'Play'} <span>{playing ? 'Ⅱ' : '▶'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => Math.min(trace.length - 1, i + 1));
                }}
                disabled={stepIndex === trace.length - 1}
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
                onChange={(event) => {
                  setPlaying(false);
                  setStepIndex(Number(event.target.value));
                }}
                aria-label="Trace step"
              />
            </label>
          </div>
        </section>
        <aside className="notes-panel">
          <div className="notes-head">
            <span>FIELD NOTES</span>
            <span className="notes-number">04 / 20</span>
          </div>
          <span className="note-kicker">THE RULE / DECREASING STACK</span>
          <h2>Keep only days still waiting for an answer.</h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{step.detail}</ExplainTerms>
          </p>
          <div className="metrics">
            <div>
              <strong>{step.stack.length}</strong>
              <span>WAITING</span>
            </div>
            <div>
              <strong>{step.answers.filter((value) => value !== null).length}</strong>
              <span>RESOLVED</span>
            </div>
          </div>
          <div className="code-note">
            <div className="code-label">
              THE PROCEDURE <span>PSEUDOCODE</span>
            </div>
            <div className="code-line">
              <span>01</span>
              <code>for each new temperature</code>
            </div>
            <div className="code-line">
              <span>02</span>
              <code> pop colder waiting days</code>
            </div>
            <div className="code-line">
              <span>03</span>
              <code> record their wait length</code>
            </div>
            <div className="code-line">
              <span>04</span>
              <code> push the current day</code>
            </div>
          </div>
          <p className="graph-complexity">
            Every day is pushed and popped at most once: O(n) time, O(n) space.
          </p>
        </aside>
      </div>
      <CodeWorkbook topicId="stacks" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>STACKS / NEXT GREATER VALUE</span>
      </footer>
    </main>
  );
}
export default StackStudy;
