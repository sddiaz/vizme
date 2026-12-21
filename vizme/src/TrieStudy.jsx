import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { topics } from './topicCatalog';
import { createTrieTrace, trieNodes, trieEdges, trieWords } from './trieTrace';
const topic = topics.find((item) => item.id === 'tries');

function TrieStudy() {
  const [prefix, setPrefix] = useState('te');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createTrieTrace(prefix), [prefix]);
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
      1100,
    );
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);
  const nodeById = Object.fromEntries(trieNodes.map((node) => [node.id, node]));
  return (
    <main id="top" className="workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> FIELD NOTE 005 <span className="eyebrow-dot">•</span>{' '}
        PREFIX TREES
      </div>
      <div className="masthead-row">
        <div>
          <h1>Tries</h1>
          <p className="lede">
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms>
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>05</span>
          <small>/ 20</small>
        </div>
      </div>
      <div className="work-grid">
        <section className="stage-panel" aria-label="Trie visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> PREFIX SEARCH / LIVE TRACE
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage trie-stage">
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 005</span>
              <span>WORD INDEX</span>
            </div>
            <svg
              className="trie-drawing"
              viewBox="0 -25 530 320"
              role="img"
              aria-label={`Trie storing ${trieWords.join(', ')}. Current prefix path: ${step.path.join(' to ')}.`}
            >
              {trieEdges.map(([from, to]) => {
                const a = nodeById[from],
                  b = nodeById[to];
                const active = step.path.includes(from) && step.path.includes(to);
                return (
                  <g key={`${from}-${to}`}>
                    <line
                      x1={a.x + 4}
                      y1={a.y + 6}
                      x2={b.x + 4}
                      y2={b.y + 6}
                      className="graph-edge-depth"
                    />
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={active ? 'graph-edge graph-edge-path' : 'graph-edge'}
                    />
                  </g>
                );
              })}
              {trieNodes.map((node) => (
                <g
                  key={node.id}
                  className={`graph-node ${step.active === node.id ? 'graph-current' : step.path.includes(node.id) ? 'graph-visited' : ''}`}
                >
                  <circle cx={node.x + 4} cy={node.y + 6} r="24" className="graph-node-depth" />
                  <circle cx={node.x} cy={node.y} r="24" className="graph-node-face" />
                  <text x={node.x} y={node.y + 7} textAnchor="middle">
                    {node.label}
                  </text>
                  {trieWords.includes(node.id) && (
                    <circle cx={node.x + 17} cy={node.y - 17} r="4" fill="#ca5438" />
                  )}
                </g>
              ))}
            </svg>
            <div className="stage-caption">
              <span>FIG. 05</span>
              <span>Shared prefixes / terminal words marked in orange</span>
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
            <span className="notes-number">05 / 20</span>
          </div>
          <label className="algorithm-select">
            PREFIX
            <select
              value={prefix}
              onChange={(event) => {
                setPlaying(false);
                setStepIndex(0);
                setPrefix(event.target.value);
              }}
            >
              <option value="te">te</option>
              <option value="inn">inn</option>
              <option value="to">to</option>
              <option value="ta">ta (missing)</option>
            </select>
          </label>
          <span className="note-kicker">THE RULE / TRIE</span>
          <h2>Follow one connection for each letter.</h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{step.detail}</ExplainTerms>
          </p>
          <div className="metrics">
            <div>
              <strong>{Math.max(0, step.path.length - 1)}</strong>
              <span>CHARACTERS READ</span>
            </div>
            <div>
              <strong>{step.matches.length}</strong>
              <span>MATCHES FOUND</span>
            </div>
          </div>
          <div className="graph-frontier-note">
            <strong>STORED WORDS</strong>
            <span>{trieWords.join(' · ')}</span>
          </div>
          <p className="graph-complexity">
            Following a prefix of length m takes O(m) steps, independent of how many words are
            stored.
          </p>
        </aside>
      </div>
      <CodeWorkbook topicId="tries" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>TRIES / PREFIX SEARCH</span>
      </footer>
    </main>
  );
}
export default TrieStudy;
