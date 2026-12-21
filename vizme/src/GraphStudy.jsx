import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { topics } from './topicCatalog';
import { createGraphTrace, graphEdges, graphNodes } from './graphTrace';

const topic = topics.find((item) => item.id === 'graph-traversal');

function GraphStudy() {
  const [method, setMethod] = useState('bfs');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const trace = useMemo(() => createGraphTrace(method), [method]);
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
      850,
    );
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);
  function setAlgorithm(next) {
    setPlaying(false);
    setStepIndex(0);
    setMethod(next);
  }
  const nodeById = Object.fromEntries(graphNodes.map((node) => [node.id, node]));
  return (
    <main id="top" className="workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> FIELD NOTE 003 <span className="eyebrow-dot">•</span>{' '}
        GRAPH TRAVERSAL
      </div>
      <div className="masthead-row">
        <div>
          <h1>Graph traversal</h1>
          <p className="lede">
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms> Here, start
            at station A and head for station F, and compare how breadth-first and depth-first
            search explore the network.
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>03</span>
          <small>/ 20</small>
        </div>
      </div>
      <div className="work-grid graph-work-grid">
        <section className="stage-panel" aria-label="Graph traversal visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> {method.toUpperCase()} / LIVE TRACE
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage graph-stage">
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 003</span>
              <span>NETWORK STUDY</span>
            </div>
            <svg
              className="graph-drawing"
              viewBox="0 0 630 300"
              role="img"
              aria-label={`Graph with stations A through G. Visited: ${step.visited.join(', ') || 'none'}. Frontier: ${step.frontier.join(', ') || 'empty'}.`}
            >
              {graphEdges.map(([from, to]) => {
                const a = nodeById[from],
                  b = nodeById[to];
                const isPath =
                  step.path.includes(from) &&
                  step.path.includes(to) &&
                  Math.abs(step.path.indexOf(from) - step.path.indexOf(to)) === 1;
                return (
                  <g key={`${from}-${to}`}>
                    <line
                      x1={a.x}
                      y1={a.y + 7}
                      x2={b.x}
                      y2={b.y + 7}
                      className="graph-edge-depth"
                    />
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={isPath ? 'graph-edge graph-edge-path' : 'graph-edge'}
                    />
                  </g>
                );
              })}
              {graphNodes.map((node) => (
                <g
                  key={node.id}
                  className={`graph-node ${step.current === node.id ? 'graph-current' : step.visited.includes(node.id) ? 'graph-visited' : step.frontier.includes(node.id) ? 'graph-frontier' : ''}`}
                >
                  <circle cx={node.x + 4} cy={node.y + 6} r="27" className="graph-node-depth" />
                  <circle cx={node.x} cy={node.y} r="27" className="graph-node-face" />
                  <text x={node.x} y={node.y + 7} textAnchor="middle">
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>
            <div className="stage-caption">
              <span>FIG. 03</span>
              <span>Graph traversal / seven stations</span>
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
            <span className="notes-number">03 / 20</span>
          </div>
          <label className="algorithm-select">
            METHOD
            <select value={method} onChange={(event) => setAlgorithm(event.target.value)}>
              <option value="bfs">Breadth-first search</option>
              <option value="dfs">Depth-first search</option>
            </select>
          </label>
          <span className="note-kicker">THE RULE / {method.toUpperCase()}</span>
          <h2>
            {method === 'bfs'
              ? 'Explore nearby stations first.'
              : 'Follow one branch before returning.'}
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{step.detail}</ExplainTerms>
          </p>
          <div className="metrics">
            <div>
              <strong>{step.visited.length}</strong>
              <span>VISITED</span>
            </div>
            <div>
              <strong>{step.frontier.length}</strong>
              <span>{method === 'bfs' ? 'IN QUEUE' : 'IN STACK'}</span>
            </div>
          </div>
          <div className="graph-frontier-note">
            <strong>UP NEXT</strong>
            <span>{step.frontier.join(' → ') || 'Empty'}</span>
          </div>
          <p className="graph-complexity">
            Both traversals inspect each station and connection at most once: O(V + E).
          </p>
        </aside>
      </div>
      <CodeWorkbook topicId="graph-traversal" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>GRAPH TRAVERSAL / BFS &amp; DFS</span>
      </footer>
    </main>
  );
}
export default GraphStudy;
