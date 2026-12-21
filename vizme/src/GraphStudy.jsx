import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { LessonDeepDive, LessonIntro } from './LessonGuide';
import { ChoiceChips, ModeSwitch, useCursorGoal } from './StudyControls';
import { topics } from './topicCatalog';
import { createGraphTrace, graphEdges, graphNodes } from './graphTrace';

const topic = topics.find((item) => item.id === 'graph-traversal');
const stationIds = graphNodes.map((node) => node.id);

// Indices of the trace steps where a station is visited.
function visitSteps(trace) {
  return trace
    .map((step, index) => (step.detail.startsWith('Visit') ? index : -1))
    .filter((i) => i >= 0);
}

function GraphStudy() {
  const [mode, setMode] = useState('try');
  const [method, setMethod] = useState('bfs');
  const [start, setStart] = useState('A');
  const [target, setTarget] = useState('F');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [wrong, setWrong] = useState(null);
  const trace = useMemo(() => createGraphTrace(method, start, target), [method, start, target]);
  const step = trace[stepIndex];
  const visits = visitSteps(trace);
  const nextVisit = visits.find((index) => index > stepIndex);
  const isTry = mode === 'try';
  const done = stepIndex === trace.length - 1;
  const structure = method === 'bfs' ? 'queue' : 'stack';
  // The station that will leave the frontier next.
  const upNext = step.frontier.length
    ? method === 'bfs'
      ? step.frontier[0]
      : step.frontier[step.frontier.length - 1]
    : null;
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
  function restart() {
    setPlaying(false);
    setStepIndex(0);
    setFeedback('');
    setWrong(null);
  }
  function change(setter, value) {
    setter(value);
    restart();
  }
  function chooseStation(id) {
    if (!isTry) {
      if (id !== start) change(setTarget, id);
      return;
    }
    if (done || nextVisit === undefined) return;
    const expected = trace[nextVisit].current;
    if (id === expected) {
      const following = visits.find((index) => index > nextVisit);
      setStepIndex(following === undefined ? trace.length - 1 : following - 1);
      setWrong(null);
      setFeedback(
        id === target
          ? `Right: ${id} is next, and it is the destination. Search complete.`
          : `Right: ${id} comes out of the ${structure} next. Its new neighbors join the ${structure}.`,
      );
      return;
    }
    setWrong(id);
    if (step.visited.includes(id))
      setFeedback(`${id} was already visited. The search never visits a station twice.`);
    else if (!step.frontier.includes(id))
      setFeedback(
        `${id} has not been discovered yet. You can only visit a station that is waiting in the ${structure}: ${step.frontier.join(', ')}.`,
      );
    else
      setFeedback(
        method === 'bfs'
          ? `${id} is waiting, but a queue hands out the station that has waited longest. Which one joined first?`
          : `${id} is waiting, but a stack hands out the station that was added most recently. Which one joined last?`,
      );
  }
  const nodeById = Object.fromEntries(graphNodes.map((node) => [node.id, node]));
  const tryPrompt = done
    ? `Done. You visited stations in ${method === 'bfs' ? 'breadth-first' : 'depth-first'} order: ${step.visited.join(' → ')}.`
    : stepIndex === 0
      ? `You are the search. Every search begins at its start station, so click ${start}.`
      : method === 'bfs'
        ? `Click the station that has been waiting in line the longest (the first one in the WAITING list).`
        : `Click the station that was added to the stack most recently (the first one in the WAITING list).`;
  const goal = useCursorGoal(
    !isTry
      ? 'Click a station to make it the goal, or press ▶ Play'
      : done
        ? `Done! Pick a new goal or method to go again.`
        : stepIndex === 0
          ? `Reach ${target}. Start by clicking ${start}.`
          : `Reach ${target}. Click the station ${method === 'bfs' ? 'that has waited longest' : 'added most recently'}.`,
  );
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
            <strong>{topic.problem}</strong> <ExplainTerms>{topic.context}</ExplainTerms> Below, you
            play the part of the search: click the stations in the order it would visit them.
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>03</span>
          <small>/ 20</small>
        </div>
      </div>
      <LessonIntro topicId="graph-traversal" />
      <div className="work-grid graph-work-grid">
        <section className="stage-panel" aria-label="Graph traversal visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" />{' '}
              {isTry
                ? `TRY IT YOURSELF / ${method.toUpperCase()}`
                : `${method.toUpperCase()} / STEP BY STEP`}
            </span>
            <span>
              STEP {String(stepIndex).padStart(2, '0')} /{' '}
              {String(trace.length - 1).padStart(2, '0')}
            </span>
          </div>
          <div className="paper-stage graph-stage" {...goal.handlers}>
            {goal.overlay}
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 003</span>
              <span>NETWORK STUDY</span>
            </div>
            <svg
              className="graph-drawing"
              viewBox="0 0 630 300"
              role="group"
              aria-label={`Stations A to G. Start ${start}, destination ${target}. Visited: ${step.visited.join(', ') || 'none'}. Waiting: ${step.frontier.join(', ') || 'none'}.`}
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
                  role="button"
                  tabIndex={0}
                  aria-label={
                    isTry ? `Visit station ${node.id} next` : `Search for station ${node.id}`
                  }
                  onClick={() => chooseStation(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      chooseStation(node.id);
                    }
                  }}
                  className={`graph-node is-clickable ${wrong === node.id ? 'is-wrong' : ''} ${step.current === node.id ? 'graph-current' : step.visited.includes(node.id) ? 'graph-visited' : step.frontier.includes(node.id) ? 'graph-frontier' : ''}`}
                >
                  <circle cx={node.x + 4} cy={node.y + 6} r="27" className="graph-node-depth" />
                  <circle cx={node.x} cy={node.y} r="27" className="graph-node-face" />
                  <text x={node.x} y={node.y + 7} textAnchor="middle">
                    {node.id}
                  </text>
                  {(node.id === start || node.id === target) && (
                    <text x={node.x} y={node.y - 36} textAnchor="middle" className="node-tag">
                      {node.id === start ? 'START' : 'GOAL'}
                    </text>
                  )}
                </g>
              ))}
            </svg>
            <div className="stage-caption">
              <span>FIG. 03</span>
              <span>
                {isTry
                  ? 'Click the station that is visited next'
                  : 'Click a station to make it the destination'}
              </span>
            </div>
          </div>
          <div className="stage-toolbar">
            {isTry ? (
              <div className="transport" aria-label="Your turn controls">
                <button type="button" className="play-button" onClick={restart}>
                  Start over <span>↺</span>
                </button>
              </div>
            ) : (
              <>
                <div className="transport" aria-label="Playback controls">
                  <button type="button" onClick={restart} aria-label="Restart trace">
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
              </>
            )}
          </div>
        </section>
        <aside className="notes-panel">
          <div className="notes-head">
            <span>FIELD NOTES</span>
            <span className="notes-number">03 / 20</span>
          </div>
          <div className="study-controls">
            <ModeSwitch mode={mode} onChange={(value) => change(setMode, value)} />
            <label className="algorithm-select">
              METHOD
              <select value={method} onChange={(event) => change(setMethod, event.target.value)}>
                <option value="bfs">Breadth-first search</option>
                <option value="dfs">Depth-first search</option>
              </select>
            </label>
            <ChoiceChips
              label="START AT"
              options={stationIds.filter((id) => id !== target)}
              value={start}
              onChange={(value) => change(setStart, value)}
            />
            <ChoiceChips
              label="GOAL"
              options={stationIds.filter((id) => id !== start)}
              value={target}
              onChange={(value) => change(setTarget, value)}
            />
          </div>
          <span className="note-kicker">THE RULE / {method.toUpperCase()}</span>
          <h2>
            {method === 'bfs'
              ? 'Visit the station that has waited longest (a queue).'
              : 'Visit the station found most recently (a stack).'}
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>{isTry ? feedback || tryPrompt : step.detail}</ExplainTerms>
          </p>
          {isTry && feedback && !done && <p className="study-hint">{tryPrompt}</p>}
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
            <strong>
              WAITING ({method === 'bfs' ? 'first in line → last' : 'top of stack → bottom'})
            </strong>
            <span>
              {(method === 'bfs' ? step.frontier : [...step.frontier].reverse()).join(' → ') ||
                'Empty'}
              {!isTry && upNext ? `  ·  next out: ${upNext}` : ''}
            </span>
          </div>
          <p className="graph-complexity">
            Both searches handle each station and each connection at most once, so the work grows
            with the size of the network: O(V + E).
          </p>
        </aside>
      </div>
      <LessonDeepDive topicId="graph-traversal" />
      <CodeWorkbook topicId="graph-traversal" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>GRAPH TRAVERSAL / BFS &amp; DFS</span>
      </footer>
    </main>
  );
}
export default GraphStudy;
