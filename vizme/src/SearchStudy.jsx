import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { topics } from './topicCatalog';
import { catalogValues, catalogTarget, createSearchTrace } from './searchTrace';

const topic = topics.find((item) => item.id === 'searching');

function SearchStudy() {
  const [method, setMethod] = useState('binary');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createSearchTrace(method), [method]);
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
        <span className="eyebrow-rule" /> FIELD NOTE 002 <span className="eyebrow-dot">•</span>{' '}
        SEARCHING
      </div>
      <div className="masthead-row">
        <div>
          <h1>Searching</h1>
          <p className="lede">
            <strong>{topic.problem}</strong>{' '}
            <ExplainTerms>{`Here, find ${catalogTarget} in a sorted list of values. Each guess lets you rule out every value on the wrong side of it, so you never need to check them all.`}</ExplainTerms>
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>02</span>
          <small>/ 20</small>
        </div>
      </div>
      <div className="work-grid">
        <section className="stage-panel" aria-label="Search visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> {method.toUpperCase()} SEARCH / LIVE TRACE
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage search-stage">
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 002</span>
              <span>CATALOG STUDY</span>
            </div>
            <div className="paper-assembly">
              <div className="paper-layer paper-layer-back" aria-hidden="true" />
              <div className="paper-layer paper-layer-middle" aria-hidden="true" />
              <div className="paper-layer paper-layer-front" aria-hidden="true" />
              <div className="card-row search-card-row">
                {catalogValues.map((value, index) => (
                  <div
                    key={value}
                    className={`paper-card search-card ${step.active === index ? 'is-active' : ''} ${step.eliminated.includes(index) ? 'is-eliminated' : ''} ${step.found && step.active === index ? 'is-found' : ''}`}
                  >
                    <span className="card-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="stage-caption">
              <span>FIG. 02</span>
              <span>Ordered catalog / target {catalogTarget}</span>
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
            <span className="notes-number">02 / 20</span>
          </div>
          <label className="algorithm-select">
            METHOD
            <select
              value={method}
              onChange={(event) => {
                setPlaying(false);
                setStepIndex(0);
                setMethod(event.target.value);
              }}
            >
              <option value="binary">Binary search</option>
              <option value="linear">Linear search</option>
            </select>
          </label>
          <span className="note-kicker">THE RULE / {method.toUpperCase()} SEARCH</span>
          <h2>
            {method === 'binary'
              ? 'Discard half the range at each step.'
              : 'Inspect positions one after another.'}
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{step.detail}</ExplainTerms>
          </p>
          <div className="metrics">
            <div>
              <strong>{step.comparisons}</strong>
              <span>INSPECTIONS</span>
            </div>
            <div>
              <strong>{catalogValues.length - step.eliminated.length}</strong>
              <span>POSSIBLE POSITIONS</span>
            </div>
          </div>
          <p className="graph-complexity">
            Binary search needs ordered data and takes O(log n) inspections. Linear search works
            without order and takes O(n) in the worst case.
          </p>
        </aside>
      </div>
      <CodeWorkbook topicId="searching" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>SEARCHING / LINEAR &amp; BINARY</span>
      </footer>
    </main>
  );
}
export default SearchStudy;
