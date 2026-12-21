import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { LessonDeepDive, LessonIntro } from './LessonGuide';
import { ChoiceChips, ListInput, ModeSwitch, parseNumbers, useCursorGoal } from './StudyControls';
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
  letterSum,
  missingPrerequisites,
  tourCost,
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
        LOOK UP <strong>{target}</strong>
        <span className="hash-math">
          {[...target].map((letter, index) => (
            <span key={index}>
              {index > 0 && ' + '}
              {letter}
              <sub>{letter.charCodeAt(0)}</sub>
            </span>
          ))}{' '}
          = {letterSum(target)} → remainder after ÷ {hashSlotCount} = <b>slot {hashKey(target)}</b>
        </span>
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
        {step.values.map((value, index) => (
          <div
            key={index}
            className={`array-value ${step.start !== null && index >= step.start && index < step.start + step.size ? 'array-value-active' : ''} ${step.bestStart !== null && index >= step.bestStart && index < step.bestStart + step.size ? 'array-value-best' : ''}`}
          >
            <span>DAY {index + 1}</span>
            <strong>{value}</strong>
            <small className="array-index">index {index}</small>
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

// Spread these onto an SVG <g> to make it act like a button.
function clickableProps(onClick, label) {
  if (!onClick) return {};
  return {
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onClick,
    onKeyDown: (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick();
      }
    },
  };
}

function NetworkStage({ kind, step, onNodeClick, nodeAction, tags = {} }) {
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
          {...clickableProps(
            onNodeClick && (() => onNodeClick(node.id)),
            `${nodeAction} ${kind === 'topological-sort' ? node.label : node.id}`,
          )}
          className={`graph-node ${onNodeClick ? 'is-clickable' : ''} ${step.current === node.id ? 'graph-current' : visitedIds.includes(node.id) ? 'graph-visited' : activeIds.includes(node.id) ? 'graph-frontier' : ''}`}
        >
          <circle cx={node.x + 4} cy={node.y + 6} r="29" className="graph-node-depth" />
          <circle cx={node.x} cy={node.y} r="29" className="graph-node-face" />
          <text x={node.x} y={node.y + 6} textAnchor="middle">
            {kind === 'topological-sort' ? node.label : node.id}
          </text>
          {tags[node.id] && (
            <text x={node.x} y={node.y - 38} textAnchor="middle" className="node-tag">
              {tags[node.id]}
            </text>
          )}
          {kind === 'shortest-path' && (
            <text x={node.x} y={node.y + 50} textAnchor="middle" className="concept-distance">
              {Number.isFinite(step.distance[node.id]) ? step.distance[node.id] : '∞'}
            </text>
          )}
          {kind === 'topological-sort' && (
            <text x={node.x} y={node.y + 49} textAnchor="middle" className="concept-distance">
              {visitedIds.includes(node.id)
                ? 'taken'
                : step.indegree[node.id] === 0
                  ? 'ready'
                  : `needs ${step.indegree[node.id]}`}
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
        {step.stream.map((score, index) => (
          <span
            key={index}
            className={`${index < step.seen ? 'heap-seen' : ''} ${index === step.seen - 1 && step.active !== null ? 'heap-active' : ''}`}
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

function UnionStage({ step, onNodeClick, picked = [] }) {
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
        <g
          key={node.id}
          {...clickableProps(() => onNodeClick(node.id), `Ask about town ${node.id}`)}
          className={`union-node is-clickable union-root-${step.group[node.id]} ${picked.includes(node.id) ? 'is-picked' : ''}`}
        >
          <circle cx={node.x + 4} cy={node.y + 6} r="32" className="graph-node-depth" />
          <circle cx={node.x} cy={node.y} r="32" className="graph-node-face" />
          <text x={node.x} y={node.y + 8} textAnchor="middle">
            {node.id}
          </text>
          <text x={node.x} y={node.y + 55} textAnchor="middle" className="concept-distance">
            LEADER {step.group[node.id]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TspStage({ step, onNodeClick }) {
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
          {...clickableProps(
            onNodeClick && (() => onNodeClick(node.id)),
            `Drive to stop ${node.id}`,
          )}
          className={`graph-node ${onNodeClick ? 'is-clickable' : ''} ${step.path.includes(node.id) ? 'graph-visited' : ''}`}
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

function ConceptStudy({ topic }) {
  const [stepIndex, setStepIndex] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hashTarget, setHashTarget] = useState('Maya');
  const [windowSize, setWindowSize] = useState(3);
  const [heapLimit, setHeapLimit] = useState(3);
  const [tspMethod, setTspMethod] = useState('nearest');
  // Lessons with a hands-on mode start in it; the rest are step-through only.
  const [mode, setMode] = useState(
    ['topological-sort', 'traveling-salesperson'].includes(topic.id) ? 'try' : 'watch',
  );
  const [arrayData, setArrayData] = useState(arrayValues);
  const [heapStream, setHeapStream] = useState(scoreStream);
  const [pathTarget, setPathTarget] = useState('F');
  const [taken, setTaken] = useState([]);
  const [route, setRoute] = useState(['A']);
  const [picked, setPicked] = useState([]);
  const [message, setMessage] = useState('');
  const trace = useMemo(() => {
    if (topic.id === 'hash-tables') return createHashTrace(hashTarget);
    if (topic.id === 'arrays') return createWindowTrace(windowSize, arrayData);
    if (topic.id === 'topological-sort') return createTopoTrace();
    if (topic.id === 'shortest-path') return createShortestTrace('A', pathTarget);
    if (topic.id === 'heaps') return createHeapTrace(heapLimit, heapStream);
    if (topic.id === 'union-find') return createUnionTrace();
    return createTspTrace(tspMethod);
  }, [topic.id, hashTarget, windowSize, arrayData, heapLimit, heapStream, pathTarget, tspMethod]);
  const isTry = mode === 'try';
  const hasTryMode = ['topological-sort', 'traveling-salesperson'].includes(topic.id);
  // In "your turn" modes the picture follows the learner's choices, not the trace.
  const traceStep = trace[Math.min(stepIndex, trace.length - 1)];
  const step =
    isTry && topic.id === 'topological-sort'
      ? {
          current: null,
          order: taken,
          queue: topoNodes
            .map((node) => node.id)
            .filter((id) => !taken.includes(id) && !missingPrerequisites(id, taken).length),
          indegree: Object.fromEntries(
            topoNodes.map((node) => [node.id, missingPrerequisites(node.id, taken).length]),
          ),
          detail: '',
        }
      : isTry && topic.id === 'traveling-salesperson'
        ? { path: route, cost: tourCost(route), detail: '' }
        : traceStep;
  const topoLabel = (id) => topoNodes.find((node) => node.id === id).label;
  const tourDone = route.length === tspNodes.length + 1;
  const goalText = {
    'hash-tables': `Press ▶ Play or → to store four names, then look up ${hashTarget}`,
    arrays: `Find the busiest ${windowSize} days in a row. Press → to slide the window.`,
    'topological-sort': isTry
      ? taken.length === topoNodes.length
        ? 'Every course is planned! Press Start over to try another order.'
        : 'Plan your degree: click a course marked “ready”.'
      : 'Press ▶ Play to watch courses unlock one by one',
    'shortest-path': `Click any place to find the cheapest route from A to it`,
    heaps: `Keep the top ${heapLimit} scores. Press → to read the next score.`,
    'union-find': 'Click two towns to check whether they are connected',
    'traveling-salesperson': isTry
      ? tourDone
        ? 'Round trip done! Press Start over to beat your score.'
        : route.length === tspNodes.length
          ? 'Click A to drive back to the depot'
          : 'Visit every stop once. Click where to drive next.'
      : 'Press ▶ Play to watch the route get built',
  }[topic.id];
  const goal = useCursorGoal(goalText);
  function takeCourse(id) {
    if (taken.includes(id)) {
      setMessage(`${topoLabel(id)} is already taken.`);
      return;
    }
    const missing = missingPrerequisites(id, taken);
    if (missing.length) {
      setMessage(
        `Not yet: ${topoLabel(id)} still needs ${missing.map(topoLabel).join(' and ')}. A course is only ready when all of its prerequisites are taken.`,
      );
      return;
    }
    const next = [...taken, id];
    setTaken(next);
    setMessage(
      next.length === topoNodes.length
        ? `You planned every course: ${next.map(topoLabel).join(' → ')}. Every arrow points forward, so the order is valid.`
        : `Took ${topoLabel(id)}. Courses that needed it now have one fewer missing prerequisite.`,
    );
  }
  function driveTo(id) {
    if (tourDone) return;
    if (route.length === tspNodes.length) {
      if (id !== 'A') {
        setMessage('Every stop is visited. Click A to drive back to the depot.');
        return;
      }
    } else if (route.includes(id)) {
      setMessage(`You already visited ${id}. Each stop is visited exactly once.`);
      return;
    }
    const next = [...route, id];
    setRoute(next);
    if (next.length === tspNodes.length + 1) {
      const cost = tourCost(next);
      setMessage(
        cost <= 19
          ? `Your tour costs ${cost}, matching the best possible tour (19). Well planned!`
          : `Your tour costs ${cost}. The quick nearest-stop tour costs 24 and the best possible costs 19. Try another order.`,
      );
    } else if (next.length === tspNodes.length) {
      setMessage(`All stops visited. Click A to return to the depot. So far: ${tourCost(next)}.`);
    } else setMessage(`Drove to ${id}. Distance so far: ${tourCost(next)}.`);
  }
  function askTowns(id) {
    const next = picked.length >= 2 ? [id] : [...picked, id];
    setPicked(next);
    if (next.length < 2) {
      setMessage(`Town ${id}’s leader is ${traceStep.group[id]}. Click a second town to compare.`);
      return;
    }
    const [a, b] = next;
    const same = traceStep.group[a] === traceStep.group[b];
    setMessage(
      a === b
        ? `That is the same town twice. Pick two different towns.`
        : `${a}’s leader is ${traceStep.group[a]} and ${b}’s leader is ${traceStep.group[b]}. ${same ? 'Same leader, so they are connected.' : 'Different leaders, so they are not connected yet.'}`,
    );
  }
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
  // A union-find answer belongs to one moment in the trace; clear it when the step changes.
  useEffect(() => {
    if (topic.id !== 'union-find') return;
    setPicked([]);
    setMessage('');
  }, [stepIndex, topic.id]);
  function resetWith(setter, value) {
    setPlaying(false);
    setStepIndex(1);
    setTaken([]);
    setRoute(['A']);
    setPicked([]);
    setMessage('');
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
                [
                  Number.isFinite(step.distance[pathTarget]) ? step.distance[pathTarget] : '∞',
                  `COST TO ${pathTarget}`,
                ],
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
                    isTry
                      ? [route.length - 1, 'DRIVES']
                      : [tspMethod === 'optimal' ? 24 : 1, 'TOURS CHECKED'],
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
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms>
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>{String(chapter).padStart(2, '0')}</span>
          <small>/ {topics.length}</small>
        </div>
      </div>
      <LessonIntro topicId={topic.id} />
      <div className="work-grid concept-grid">
        <section className="stage-panel" aria-label={`${topic.name} visualization`}>
          <div className="panel-heading">
            <span>
              <span className="signal-dot" /> {label} / {isTry ? 'TRY IT YOURSELF' : 'STEP BY STEP'}
            </span>
            {!isTry && (
              <span>
                STEP {String(stepIndex).padStart(2, '0')} /{' '}
                {String(trace.length - 1).padStart(2, '0')}
              </span>
            )}
          </div>
          <div className="paper-stage concept-stage" {...goal.handlers}>
            {goal.overlay}
            <div className="concept-legend">
              {topic.id === 'hash-tables'
                ? 'A name’s letters decide which numbered slot it is stored in'
                : topic.id === 'arrays'
                  ? 'Shaded cards are inside the window; outlined cards are the best stretch so far'
                  : topic.id === 'topological-sort'
                    ? isTry
                      ? 'Click a course marked “ready” to take it'
                      : 'An arrow points from a course to a course that requires it'
                    : topic.id === 'shortest-path'
                      ? 'Numbers on roads are travel costs. Numbers under places are the cheapest known cost from A. Click a place to make it the destination.'
                      : topic.id === 'heaps'
                        ? 'The top circle is the lowest of the scores being kept'
                        : topic.id === 'union-find'
                          ? 'Same color = same group. Click two towns to ask if they are connected.'
                          : isTry
                            ? 'Start at A. Click stops in the order you would drive.'
                            : 'Compare a quick route with the shortest possible tour'}
            </div>
            {topic.id === 'hash-tables' ? (
              <HashStage step={step} target={hashTarget} />
            ) : topic.id === 'arrays' ? (
              <ArrayStage step={step} />
            ) : ['topological-sort', 'shortest-path'].includes(topic.id) ? (
              <NetworkStage
                kind={topic.id}
                step={step}
                onNodeClick={
                  topic.id === 'shortest-path'
                    ? (id) => id !== 'A' && resetWith(setPathTarget, id)
                    : isTry
                      ? takeCourse
                      : undefined
                }
                nodeAction={topic.id === 'shortest-path' ? 'Find the cheapest route to' : 'Take'}
                tags={topic.id === 'shortest-path' ? { A: 'START', [pathTarget]: 'GOAL' } : {}}
              />
            ) : topic.id === 'heaps' ? (
              <HeapStage step={step} />
            ) : topic.id === 'union-find' ? (
              <UnionStage step={step} onNodeClick={askTowns} picked={picked} />
            ) : (
              <TspStage step={step} onNodeClick={isTry ? driveTo : undefined} />
            )}
          </div>
          <div className="stage-toolbar">
            {isTry ? (
              <div className="transport" aria-label="Your turn controls">
                <button
                  type="button"
                  className="play-button"
                  onClick={() => resetWith(setMode, 'try')}
                >
                  Start over <span>↺</span>
                </button>
              </div>
            ) : (
              <>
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
              </>
            )}
          </div>
        </section>
        <aside className="notes-panel">
          <div className="notes-head">
            <span>FIELD NOTES</span>
            <span className="notes-number">
              {String(chapter).padStart(2, '0')} / {topics.length}
            </span>
          </div>
          <div className="study-controls">
            {hasTryMode && (
              <ModeSwitch mode={mode} onChange={(value) => resetWith(setMode, value)} />
            )}
            {topic.id === 'hash-tables' && (
              <>
                <ChoiceChips
                  label="LOOK UP"
                  options={[...hashContacts.map((item) => item.key), 'Zoe']}
                  value={hashTarget}
                  onChange={(value) => resetWith(setHashTarget, value)}
                />
                <ListInput
                  label="OR TYPE ANY NAME"
                  value={hashTarget}
                  parse={(text) => {
                    const name = text.trim();
                    if (!/^[A-Za-z]{1,10}$/.test(name))
                      return { error: 'Use 1 to 10 letters, with no spaces.' };
                    return { value: name[0].toUpperCase() + name.slice(1).toLowerCase() };
                  }}
                  onApply={(value) => resetWith(setHashTarget, value)}
                  hint="See which slot your name lands in, then whether it is stored."
                />
              </>
            )}
            {topic.id === 'arrays' && (
              <>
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
                <ListInput
                  label="VISITS PER DAY"
                  value={arrayData.join(', ')}
                  parse={(text) =>
                    parseNumbers(text, { min: 0, max: 99, minCount: 4, maxCount: 9 })
                  }
                  onApply={(value) => resetWith(setArrayData, value)}
                  hint="Type 4 to 9 daily counts, then guess the busiest stretch before you press play."
                />
              </>
            )}
            {topic.id === 'heaps' && (
              <>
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
                <ListInput
                  label="SCORES, IN THE ORDER THEY ARRIVE"
                  value={heapStream.join(', ')}
                  parse={(text) =>
                    parseNumbers(text, { min: 0, max: 99, minCount: 4, maxCount: 10 })
                  }
                  onApply={(value) => resetWith(setHeapStream, value)}
                  hint="Try scores arriving in increasing order and watch the top keep changing."
                />
              </>
            )}
            {topic.id === 'shortest-path' && (
              <ChoiceChips
                label="DESTINATION"
                options={pathNodes.map((node) => node.id).filter((id) => id !== 'A')}
                value={pathTarget}
                onChange={(value) => resetWith(setPathTarget, value)}
              />
            )}
            {topic.id === 'traveling-salesperson' && !isTry && (
              <label className="algorithm-select">
                ROUTE METHOD
                <select
                  value={tspMethod}
                  onChange={(event) => resetWith(setTspMethod, event.target.value)}
                >
                  <option value="nearest">Nearest stop first (quick)</option>
                  <option value="optimal">Check every route (best)</option>
                </select>
              </label>
            )}
          </div>
          <span className="note-kicker">THE RULE / {label}</span>
          <h2>
            <ExplainTerms>{topic.idea}</ExplainTerms>
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>
              {message ||
                (isTry && topic.id === 'topological-sort'
                  ? 'Intro CS and Calculus have no prerequisites. Pick either one to start.'
                  : isTry
                    ? 'You are at the depot, A. Click the stop you want to drive to first.'
                    : step.detail)}
            </ExplainTerms>
          </p>
          {message && topic.id === 'union-find' && (
            <p className="study-hint">Use the steps to add roads, then ask again.</p>
          )}
          <div className="metrics">
            {metrics.map(([value, name]) => (
              <div key={name}>
                <strong>{value}</strong>
                <span>{name}</span>
              </div>
            ))}
          </div>
          {topic.id === 'traveling-salesperson' && (isTry || stepIndex === trace.length - 1) && (
            <div className="graph-frontier-note">
              <strong>TOUR COMPARISON</strong>
              <span>QUICK 24 · OPTIMAL 19</span>
            </div>
          )}
          <p className="graph-complexity">
            <ExplainTerms>
              {topic.id === 'hash-tables'
                ? 'A lookup checks one slot, not the whole table, so it stays fast however many names are stored. A crowded slot is the only thing that slows it down.'
                : topic.id === 'arrays'
                  ? 'After the first window, each move is one addition and one subtraction, so the whole pass grows in step with the number of days.'
                  : topic.id === 'topological-sort'
                    ? 'Each course and each arrow is handled once.'
                    : topic.id === 'shortest-path'
                      ? 'Every road cost here is zero or more. That is what makes a settled cost final.'
                      : topic.id === 'heaps'
                        ? 'Each new score only compares its way down a short tree, so keeping the top few stays fast even for a huge stream.'
                        : topic.id === 'union-find'
                          ? 'Two shortcuts keep leaders close: path compression and union by rank.'
                          : 'Checking every route means 24 routes for these 4 stops, and the count explodes as stops are added. The quick method builds just one route.'}
            </ExplainTerms>
          </p>
        </aside>
      </div>
      <LessonDeepDive topicId={topic.id} />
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
