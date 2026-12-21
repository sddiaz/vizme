import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { reverseSteps, treeDepthSteps, treeNodes } from './structureLessons';

export default function StructureStudy({ topic }) {
  const list = topic.id === 'linked-lists';
  const trace = useMemo(() => (list ? reverseSteps() : treeDepthSteps()), [list]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = trace[index];
  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(
      () =>
        setIndex((current) => {
          if (current >= trace.length - 1) {
            setPlaying(false);
            return current;
          }
          return current + 1;
        }),
      900,
    );
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);
  const positions = [75, 210, 345, 480];
  return (
    <main id="top" className="workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> INTERACTIVE STUDY <span className="eyebrow-dot">•</span>{' '}
        DATA STRUCTURES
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
              <span className="signal-dot" /> {list ? 'REVERSE A LIST' : 'MAXIMUM DEPTH'}
            </span>
            <span>
              STEP {index} / {trace.length - 1}
            </span>
          </div>
          <div className="paper-stage graph-stage">
            {list ? (
              <svg
                className="structure-drawing"
                viewBox="0 0 560 280"
                role="img"
                aria-label={`Current item: ${step.current === -1 ? 'none' : step.current + 1}; reversed head: ${step.previous === -1 ? 'none' : step.previous + 1}.`}
              >
                <defs>
                  <marker
                    id="list-arrow"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="8"
                    markerHeight="8"
                    orient="auto"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#075d60" />
                  </marker>
                </defs>
                {step.links.map((to, from) =>
                  to === -1 ? null : (
                    <line
                      key={from}
                      x1={positions[from] + (to > from ? 34 : -34)}
                      y1="145"
                      x2={positions[to] + (to > from ? -42 : 42)}
                      y2="145"
                      className="concept-edge"
                      markerEnd="url(#list-arrow)"
                    />
                  ),
                )}
                {positions.map((x, i) => (
                  <g
                    key={i}
                    className={`graph-node ${step.current === i ? 'graph-current' : step.previous === i ? 'graph-visited' : ''}`}
                  >
                    <circle cx={x + 4} cy="151" r="31" className="graph-node-depth" />
                    <circle cx={x} cy="145" r="31" className="graph-node-face" />
                    <text x={x} y="153" textAnchor="middle">
                      {i + 1}
                    </text>
                    <text x={x} y="205" textAnchor="middle" className="structure-label">
                      {step.current === i ? 'CURRENT' : step.previous === i ? 'PREVIOUS' : ''}
                    </text>
                  </g>
                ))}
              </svg>
            ) : (
              <svg
                className="structure-drawing"
                viewBox="0 0 600 300"
                role="img"
                aria-label={`Current item: ${step.current === -1 ? 'none' : treeNodes[step.current].value}.`}
              >
                {treeNodes.flatMap((node) =>
                  [node.left, node.right]
                    .filter((i) => i !== -1)
                    .map((i) => (
                      <line
                        key={`${node.id}-${i}`}
                        x1={node.x}
                        y1={node.y}
                        x2={treeNodes[i].x}
                        y2={treeNodes[i].y}
                        className="concept-edge"
                      />
                    )),
                )}
                {treeNodes.map((node) => (
                  <g
                    key={node.id}
                    className={`graph-node ${step.current === node.id ? 'graph-current' : step.depths[node.id] ? 'graph-visited' : ''}`}
                  >
                    <circle cx={node.x + 4} cy={node.y + 6} r="28" className="graph-node-depth" />
                    <circle cx={node.x} cy={node.y} r="28" className="graph-node-face" />
                    <text x={node.x} y={node.y + 8} textAnchor="middle">
                      {node.value}
                    </text>
                    {step.depths[node.id] && (
                      <text
                        x={node.x}
                        y={node.y + 49}
                        textAnchor="middle"
                        className="structure-label"
                      >
                        DEPTH {step.depths[node.id]}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            )}
          </div>
          <div className="stage-toolbar">
            <div className="transport" aria-label="Playback controls">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setIndex(0);
                }}
                aria-label="Restart trace"
              >
                ↺
              </button>
              <button
                type="button"
                disabled={index === 0}
                onClick={() => {
                  setPlaying(false);
                  setIndex((i) => i - 1);
                }}
                aria-label="Previous step"
              >
                ←
              </button>
              <button
                type="button"
                className="play-button"
                onClick={() => {
                  if (index === trace.length - 1) setIndex(0);
                  setPlaying((p) => !p);
                }}
              >
                {playing ? 'Pause' : 'Play'} <span>{playing ? 'Ⅱ' : '▶'}</span>
              </button>
              <button
                type="button"
                disabled={index === trace.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setIndex((i) => i + 1);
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
                value={index}
                onChange={(e) => {
                  setPlaying(false);
                  setIndex(Number(e.target.value));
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
          <p className="graph-complexity">
            {list
              ? 'Visit each item once. Time: O(n). Extra space: O(1).'
              : 'Visit each item once. Time: O(n). The call stack holds the path currently being explored.'}
          </p>
          <div className="structure-explain">
            <strong>Why it matters</strong>
            <p>
              {list
                ? 'Changing a link is quick when you already have the item. Finding an item takes a walk from the start.'
                : 'Trees organize related items into branches. The same walk helps you search folders, menus, and nested data.'}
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
