import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { topics } from './topicCatalog';
import {
  arrayValues,
  createHashTrace,
  createShortestTrace,
  createTopoTrace,
  createWindowTrace,
  hashContacts,
  hashKey,
  hashSlotCount,
  pathEdges,
  pathNodes,
  topoEdges,
  topoNodes,
  createHeapTrace,
  createUnionTrace,
  createTspTrace,
  scoreStream,
  unionNodes,
  unionEdges,
  tspNodes,
  tspDistance,
} from './conceptTraces';

function HashStage({ step, target }) {
  return (
    <div className="concept-hash" aria-label={`Hash table looking up ${target}`}>
      <div className="hash-target">
        LOOKUP <strong>{target}</strong>
        <span>Character codes mod 5 → slot {hashKey(target)}</span>
      </div>
      <div className="hash-slots">
        {Array.from({ length: hashSlotCount }, (_, index) => (
          <div
            key={index}
            className={`hash-slot ${step.activeSlot === index ? 'hash-slot-active' : ''}`}
          >
            <span className="hash-slot-index">{index}</span>
            <div>
              {step.slots[index].length ? (
                step.slots[index].map((item) => (
                  <span
                    key={item.key}
                    className={`hash-entry ${step.activeKey === item.key ? 'hash-entry-active' : ''} ${step.found && step.activeKey === item.key ? 'hash-entry-found' : ''}`}
                  >
                    {item.key}
                    <small>{item.value}</small>
                  </span>
                ))
              ) : (
                <em>empty</em>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArrayStage({ step }) {
  return (
    <div className="concept-array" aria-label="Daily visit counts and current sliding window">
      <div className="array-values">
        {arrayValues.map((value, index) => (
          <div
            key={index}
            className={`array-value ${step.start !== null && index >= step.start && index < step.start + step.size ? 'array-value-active' : ''} ${step.bestStart !== null && index >= step.bestStart && index < step.bestStart + step.size ? 'array-value-best' : ''}`}
          >
            <span>DAY {index + 1}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="array-summary">
        <span>
          CURRENT WINDOW{' '}
          <strong>
            {step.start === null ? '—' : `${step.start + 1}–${step.start + step.size}`}
          </strong>
        </span>
        <span>
          RUNNING TOTAL <strong>{step.start === null ? '—' : step.sum}</strong>
        </span>
      </div>
    </div>
  );
}

function NetworkStage({ kind, step }) {
  const nodes = kind === 'topological-sort' ? topoNodes : pathNodes;
  const edges = kind === 'topological-sort' ? topoEdges : pathEdges;
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const activeIds = kind === 'topological-sort' ? step.queue : [];
  const visitedIds = kind === 'topological-sort' ? step.order : step.settled;
  return (
    <svg
      className={`concept-network ${kind === 'topological-sort' ? 'is-topo' : ''}`}
      viewBox="0 0 690 350"
      role="img"
      aria-label={
        kind === 'topological-sort'
          ? `Dependency graph. Completed: ${step.order.join(', ') || 'none'}. Ready: ${step.queue.join(', ') || 'none'}.`
          : `Weighted route graph. Settled: ${step.settled.join(', ') || 'none'}.`
      }
    >
      <defs>
        <marker
          id="concept-arrow"
          viewBox="0 0 10 10"
          refX="15"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#355d5b" />
        </marker>
      </defs>
      {edges.map(([from, to, weight]) => {
        const a = byId[from],
          b = byId[to];
        const isPath =
          kind === 'shortest-path' &&
          step.path.includes(from) &&
          step.path.includes(to) &&
          Math.abs(step.path.indexOf(from) - step.path.indexOf(to)) === 1;
        const isActive =
          kind === 'shortest-path' &&
          step.edge &&
          ((step.edge[0] === from && step.edge[1] === to) ||
            (step.edge[0] === to && step.edge[1] === from));
        return (
          <g key={`${from}-${to}`}>
            <line x1={a.x} y1={a.y + 5} x2={b.x} y2={b.y + 5} className="concept-edge-depth" />
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={`concept-edge ${isPath ? 'concept-edge-path' : isActive ? 'concept-edge-active' : ''}`}
              markerEnd={kind === 'topological-sort' ? 'url(#concept-arrow)' : undefined}
            />
            {weight && (
              <g>
                <rect
                  x={(a.x + b.x) / 2 - 13}
                  y={(a.y + b.y) / 2 - 13}
                  width="26"
                  height="23"
                  className="concept-weight-back"
                />
                <text
                  x={(a.x + b.x) / 2}
                  y={(a.y + b.y) / 2 + 4}
                  textAnchor="middle"
                  className="concept-weight"
                >
                  {weight}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {nodes.map((node) => (
        <g
          key={node.id}
          className={`graph-node ${step.current === node.id ? 'graph-current' : visitedIds.includes(node.id) ? 'graph-visited' : activeIds.includes(node.id) ? 'graph-frontier' : ''}`}
        >
          <circle cx={node.x + 4} cy={node.y + 6} r="29" className="graph-node-depth" />
          <circle cx={node.x} cy={node.y} r="29" className="graph-node-face" />
          <text x={node.x} y={node.y + 6} textAnchor="middle">
            {kind === 'topological-sort' ? node.label : node.id}
          </text>
          {kind === 'shortest-path' && (
            <text x={node.x} y={node.y + 50} textAnchor="middle" className="concept-distance">
              {Number.isFinite(step.distance[node.id]) ? step.distance[node.id] : '∞'}
            </text>
          )}
          {kind === 'topological-sort' && (
            <text x={node.x} y={node.y + 49} textAnchor="middle" className="concept-distance">
              {step.indegree[node.id]} left
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function HeapStage({ step }) {
  const positions = [
    [350, 95],
    [235, 200],
    [465, 200],
    [170, 305],
  ];
  return (
    <div className="concept-heap" aria-label={`Top scores heap after ${step.seen} inputs`}>
      <div className="heap-stream">
        {scoreStream.map((score, index) => (
          <span
            key={index}
            className={`${index < step.seen ? 'heap-seen' : ''} ${step.active === score ? 'heap-active' : ''}`}
          >
            {score}
          </span>
        ))}
      </div>
      <svg
        viewBox="0 0 700 360"
        role="img"
        aria-label={`Min heap: ${step.heap.join(', ') || 'empty'}`}
      >
        {step.heap.map((_, index) =>
          index === 0 ? null : (
            <line
              key={`e-${index}`}
              x1={positions[Math.floor((index - 1) / 2)][0]}
              y1={positions[Math.floor((index - 1) / 2)][1]}
              x2={positions[index][0]}
              y2={positions[index][1]}
              className="concept-edge"
            />
          ),
        )}
        {step.heap.map((score, index) => (
          <g key={index} className={index === 0 ? 'heap-root' : ''}>
            <circle
              cx={positions[index][0] + 4}
              cy={positions[index][1] + 6}
              r="32"
              className="graph-node-depth"
            />
            <circle
              cx={positions[index][0]}
              cy={positions[index][1]}
              r="32"
              className="graph-node-face"
            />
            <text x={positions[index][0]} y={positions[index][1] + 8} textAnchor="middle">
              {score}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function UnionStage({ step }) {
  const byId = Object.fromEntries(unionNodes.map((node) => [node.id, node]));
  return (
    <svg
      className="concept-network union-network"
      viewBox="0 0 600 350"
      role="img"
      aria-label={`Connected components: ${step.groupCount}. Active edge: ${step.edge?.join(' to ') || 'none'}.`}
    >
      {unionEdges.map(([from, to]) => {
        const a = byId[from],
          b = byId[to];
        const connected = step.connected.some(([left, right]) => left === from && right === to);
        const active = step.edge?.[0] === from && step.edge?.[1] === to;
        return (
          <line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            className={`union-edge ${connected ? 'union-edge-connected' : ''} ${active ? 'union-edge-active' : ''}`}
          />
        );
      })}
      {unionNodes.map((node) => (
        <g key={node.id} className={`union-node union-root-${step.group[node.id]}`}>
          <circle cx={node.x + 4} cy={node.y + 6} r="32" className="graph-node-depth" />
          <circle cx={node.x} cy={node.y} r="32" className="graph-node-face" />
          <text x={node.x} y={node.y + 8} textAnchor="middle">
            {node.id}
          </text>
          <text x={node.x} y={node.y + 55} textAnchor="middle" className="concept-distance">
            GROUP {step.group[node.id]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TspStage({ step }) {
  const byId = Object.fromEntries(tspNodes.map((node) => [node.id, node]));
  return (
    <svg
      className="concept-network tsp-network"
      viewBox="0 0 690 350"
      role="img"
      aria-label={`Tour: ${step.path.join(' to ')}. Cost: ${step.cost}.`}
    >
      {step.path.slice(1).map((id, index) => {
        const a = byId[step.path[index]],
          b = byId[id];
        return (
          <g key={`${index}-${id}`}>
            <line x1={a.x} y1={a.y + 5} x2={b.x} y2={b.y + 5} className="concept-edge-depth" />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="concept-edge-path" />
            <rect
              x={(a.x + b.x) / 2 - 13}
              y={(a.y + b.y) / 2 - 12}
              width="26"
              height="23"
              className="concept-weight-back"
            />
            <text
              x={(a.x + b.x) / 2}
              y={(a.y + b.y) / 2 + 5}
              textAnchor="middle"
              className="concept-weight"
            >
              {tspDistance(a, b)}
            </text>
          </g>
        );
      })}
      {tspNodes.map((node) => (
        <g
          key={node.id}
          className={`graph-node ${step.path.includes(node.id) ? 'graph-visited' : ''}`}
        >
          <circle cx={node.x + 4} cy={node.y + 6} r="31" className="graph-node-depth" />
          <circle cx={node.x} cy={node.y} r="31" className="graph-node-face" />
          <text x={node.x} y={node.y + 8} textAnchor="middle">
            {node.id}
          </text>
        </g>
      ))}
    </svg>
  );
}

const examples = {
  'hash-tables':
    'Example: Store a phone number under a name, then look it up without scanning every contact.',
  arrays:
    'Example: Store daily temperatures in order; index 0 gives the first day. A sliding window can find the warmest three-day stretch.',
  heaps: 'Example: Keep the three highest scores as new scores arrive.',
  'topological-sort':
    'Example: Install dependencies before running a build, and run tests before deploying.',
  'shortest-path': 'Example: Find the quickest route when each road has a different travel time.',
  'union-find': 'Example: As roads are added, check whether two towns are connected.',
  'traveling-salesperson': 'Example: Visit every delivery address once and return to the depot.',
};

function ConceptStudy({ topic }) {
  const [stepIndex, setStepIndex] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hashTarget, setHashTarget] = useState('Maya');
  const [windowSize, setWindowSize] = useState(3);
  const [heapLimit, setHeapLimit] = useState(3);
  const [tspMethod, setTspMethod] = useState('nearest');
  const trace = useMemo(() => {
    if (topic.id === 'hash-tables') return createHashTrace(hashTarget);
    if (topic.id === 'arrays') return createWindowTrace(windowSize);
    if (topic.id === 'topological-sort') return createTopoTrace();
    if (topic.id === 'shortest-path') return createShortestTrace();
    if (topic.id === 'heaps') return createHeapTrace(heapLimit);
    if (topic.id === 'union-find') return createUnionTrace();
    return createTspTrace(tspMethod);
  }, [topic.id, hashTarget, windowSize, heapLimit, tspMethod]);
  const step = trace[stepIndex];
  const chapter = topics.indexOf(topic) + 1;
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
  function resetWith(setter, value) {
    setPlaying(false);
    setStepIndex(1);
    setter(value);
  }
  const metrics =
    topic.id === 'hash-tables'
      ? [
          [step.comparisons, 'KEY CHECKS'],
          [step.activeSlot === null ? '—' : step.activeSlot, 'HASH SLOT'],
        ]
      : topic.id === 'arrays'
        ? [
            [step.start === null ? '—' : step.sum, 'WINDOW TOTAL'],
            [step.bestStart === null ? '—' : step.bestSum, 'BEST TOTAL'],
          ]
        : topic.id === 'topological-sort'
          ? [
              [step.order.length, 'COMPLETED'],
              [step.queue.length, 'READY'],
            ]
          : topic.id === 'shortest-path'
            ? [
                [step.settled.length, 'SETTLED'],
                [Number.isFinite(step.distance.F) ? step.distance.F : '∞', 'COST TO F'],
              ]
            : topic.id === 'heaps'
              ? [
                  [step.seen, 'SCORES READ'],
                  [step.heap.length ? step.heap[0] : '—', 'SMALLEST KEPT'],
                ]
              : topic.id === 'union-find'
                ? [
                    [step.groupCount, 'GROUPS'],
                    [step.connected.length, 'LINKS ADDED'],
                  ]
                : [
                    [step.cost, 'TOUR COST'],
                    [tspMethod === 'optimal' ? 24 : 1, 'TOURS CHECKED'],
                  ];
  const label = {
    'hash-tables': 'HASH LOOKUP',
    arrays: 'SLIDING WINDOW',
    'topological-sort': 'KAHN’S ALGORITHM',
    'shortest-path': 'DIJKSTRA’S ALGORITHM',
    heaps: 'TOP K / MIN HEAP',
    'union-find': 'DISJOINT SET',
    'traveling-salesperson': 'TOUR COMPARISON',
  }[topic.id];
  return (
    <main id="top" className="workspace concept-study">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> FIELD NOTE {String(chapter).padStart(3, '0')}{' '}
        <span className="eyebrow-dot">•</span> {topic.type.toUpperCase()}
      </div>
      <div className="masthead-row">
        <div>
          <h1>{topic.name}</h1>
          <p className="lede">
            <strong>{topic.problem}</strong> {examples[topic.id]}
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>{String(chapter).padStart(2, '0')}</span>
          <small>/ {topics.length}</small>
        </div>
      </div>
      <div className="work-grid concept-grid">
        <section className="stage-panel" aria-label={`${topic.name} visualization`}>
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> {label} / LIVE TRACE
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage concept-stage">
            <div className="concept-legend">
              {topic.id === 'hash-tables'
                ? 'Each name hashes to one numbered bucket'
                : topic.id === 'arrays'
                  ? 'Shaded cards are the current window'
                  : topic.id === 'topological-sort'
                    ? 'Arrows point from prerequisite to dependent'
                    : topic.id === 'shortest-path'
                      ? 'Edge labels are costs; node labels below are best known totals'
                      : topic.id === 'heaps'
                        ? 'Root = smallest of the kept top scores'
                        : topic.id === 'union-find'
                          ? 'Matching colors share a connected group'
                          : 'Compare a quick route with the shortest tour'}
            </div>
            {topic.id === 'hash-tables' ? (
              <HashStage step={step} target={hashTarget} />
            ) : topic.id === 'arrays' ? (
              <ArrayStage step={step} />
            ) : ['topological-sort', 'shortest-path'].includes(topic.id) ? (
              <NetworkStage kind={topic.id} step={step} />
            ) : topic.id === 'heaps' ? (
              <HeapStage step={step} />
            ) : topic.id === 'union-find' ? (
              <UnionStage step={step} />
            ) : (
              <TspStage step={step} />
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
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((index) => Math.max(0, index - 1));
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
                  setStepIndex((index) => Math.min(trace.length - 1, index + 1));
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
            <span className="notes-number">
              {String(chapter).padStart(2, '0')} / {topics.length}
            </span>
          </div>
          {topic.id === 'hash-tables' && (
            <label className="algorithm-select">
              FIND CONTACT
              <select
                value={hashTarget}
                onChange={(event) => resetWith(setHashTarget, event.target.value)}
              >
                {hashContacts.map((item) => (
                  <option key={item.key}>{item.key}</option>
                ))}
                <option>Zoe</option>
              </select>
            </label>
          )}
          {topic.id === 'arrays' && (
            <label className="algorithm-select">
              WINDOW SIZE
              <select
                value={windowSize}
                onChange={(event) => resetWith(setWindowSize, Number(event.target.value))}
              >
                <option value="2">2 days</option>
                <option value="3">3 days</option>
                <option value="4">4 days</option>
              </select>
            </label>
          )}
          {topic.id === 'heaps' && (
            <label className="algorithm-select">
              KEEP TOP
              <select
                value={heapLimit}
                onChange={(event) => resetWith(setHeapLimit, Number(event.target.value))}
              >
                <option value="2">2 scores</option>
                <option value="3">3 scores</option>
                <option value="4">4 scores</option>
              </select>
            </label>
          )}
          {topic.id === 'traveling-salesperson' && (
            <label className="algorithm-select">
              ROUTE METHOD
              <select
                value={tspMethod}
                onChange={(event) => resetWith(setTspMethod, event.target.value)}
              >
                <option value="nearest">Nearest neighbor</option>
                <option value="optimal">Optimal (all tours)</option>
              </select>
            </label>
          )}
          <span className="note-kicker">THE RULE / {label}</span>
          <h2>
            <ExplainTerms>{topic.idea}</ExplainTerms>
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{step.detail}</ExplainTerms>
          </p>
          <div className="metrics">
            {metrics.map(([value, name]) => (
              <div key={name}>
                <strong>{value}</strong>
                <span>{name}</span>
              </div>
            ))}
          </div>
          {topic.id === 'traveling-salesperson' && stepIndex === trace.length - 1 && (
            <div className="graph-frontier-note">
              <strong>TOUR COMPARISON</strong>
              <span>QUICK 24 · OPTIMAL 19</span>
            </div>
          )}
          <p className="graph-complexity">
            <ExplainTerms>
              {topic.id === 'hash-tables'
                ? 'Average lookup is O(1); collisions can make a bucket longer.'
                : topic.id === 'arrays'
                  ? 'After the first window, each step adds one value and removes one: O(n) time.'
                  : topic.id === 'topological-sort'
                    ? 'Each task and dependency is processed once: O(V + E).'
                    : topic.id === 'shortest-path'
                      ? 'This small graph scans unsettled nodes; a priority queue scales Dijkstra to larger sparse graphs. Edge costs must be nonnegative.'
                      : topic.id === 'heaps'
                        ? 'Each score can update the K-item heap in O(log K) time.'
                        : topic.id === 'union-find'
                          ? 'Two shortcuts keep lookups fast: path compression shortens routes to the leader, and union by rank keeps groups shallow.'
                          : 'Exact search checks 4! = 24 tours here; nearest neighbor checks one quick tour but can miss the best.'}
            </ExplainTerms>
          </p>
        </aside>
      </div>
      <details className="sorting-reference">
        <summary>
          Methods worth knowing <span>{topic.methods.length} APPROACHES ↗</span>
        </summary>
        <div className="method-list">
          {topic.methods.map(([name, explanation]) => (
            <div className="method-row" key={name}>
              <strong>{name}</strong>
              <span>
                <ExplainTerms>{explanation}</ExplainTerms>
              </span>
            </div>
          ))}
        </div>
        <div className="source-list">
          <strong>FURTHER READING</strong>
          {topic.sources.map(([name, url]) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
          ))}
        </div>
      </details>
      <CodeWorkbook topicId={topic.id} />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>{topic.name.toUpperCase()}</span>
      </footer>
    </main>
  );
}
export default ConceptStudy;
