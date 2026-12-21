import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import './App.css';
import { sortingAlgorithms, createSortingTrace } from './sortingTrace';
import Explore from './Explore';
import GraphStudy from './GraphStudy';
import SearchStudy from './SearchStudy';
import StackStudy from './StackStudy';
import TrieStudy from './TrieStudy';
import ConceptStudy from './ConceptStudy';
import StructureStudy from './StructureStudy';
import PatternStudy from './PatternStudy';
import { patternLessons } from './patternLessons';
import { topics } from './topicCatalog';

const firstHand = [6, 2, 8, 3, 7, 1, 5, 4];
const secondHand = [4, 7, 1, 6, 2, 8, 3, 5];
const sortingTopic = topics.find((topic) => topic.id === 'sorting');
const routeAliases = {
  searching: 'search',
  'graph-traversal': 'graph',
  stacks: 'stack',
  tries: 'trie',
};
const routePaths = {
  explore: '/',
  sorting: '/sorting',
  search: '/searching',
  graph: '/graph-traversal',
  stack: '/stacks',
  trie: '/tries',
};

function viewFromPath() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!slug) return 'explore';
  if (!topics.some((topic) => topic.id === slug)) return 'explore';
  return routeAliases[slug] || slug;
}

function App() {
  const [view, setView] = useState(viewFromPath);
  const [cards, setCards] = useState(firstHand);
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState(0);
  const [mode, setMode] = useState('problem');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [algorithmId, setAlgorithmId] = useState('bubble');
  const algorithm = sortingAlgorithms.find((item) => item.id === algorithmId);
  const trace = useMemo(() => createSortingTrace(cards, algorithmId), [cards, algorithmId]);
  const step = trace[stepIndex];
  const isField = mode === 'field';
  const visibleValues = isField ? step.values : cards;
  const sorted = cards.every((value, index) => index === 0 || cards[index - 1] <= value);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setStepIndex((current) => {
        if (current >= trace.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [playing, trace.length]);

  function chooseCard(index) {
    if (isField) return;
    if (selected === null) {
      setSelected(index);
      return;
    }
    if (selected !== index) {
      const next = [...cards];
      [next[selected], next[index]] = [next[index], next[selected]];
      setCards(next);
      setMoves((count) => count + 1);
    }
    setSelected(null);
  }

  function shuffle() {
    setCards((current) => (current.join(',') === firstHand.join(',') ? secondHand : firstHand));
    setSelected(null);
    setMoves(0);
    setStepIndex(0);
    setPlaying(false);
  }

  function navigateTo(topic) {
    const nextView = routeAliases[topic] || topic;
    const path = routePaths[nextView] || `/${topic}`;
    if (window.location.pathname !== path) window.history.pushState(null, '', path);
    setView(nextView);
    setPlaying(false);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function followLink(event, topic) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    navigateTo(topic);
  }

  useEffect(() => {
    const onPopState = () => {
      setView(viewFromPath());
      setPlaying(false);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function openField() {
    setPlaying(false);
    setSelected(null);
    setStepIndex(0);
    setMode('field');
    setView('sorting');
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          className="brand"
          href="/"
          onClick={(event) => {
            followLink(event, 'explore');
            setMode('problem');
          }}
          aria-label="Vizme home"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>
            vizme<span className="brand-stop">.</span>
          </span>
        </a>
        <nav aria-label="Topics" className="topnav">
          <a
            className={view === 'explore' ? 'nav-active nav-button' : 'nav-button'}
            href="/"
            onClick={(event) => followLink(event, 'explore')}
          >
            Explore
          </a>
          <a
            className={view === 'sorting' ? 'nav-active nav-button' : 'nav-button'}
            href="/sorting"
            onClick={(event) => followLink(event, 'sorting')}
          >
            01 / Sorting
          </a>
          <a
            className={view === 'search' ? 'nav-active nav-button' : 'nav-button'}
            href="/searching"
            onClick={(event) => followLink(event, 'search')}
          >
            02 / Searching
          </a>
          <a
            className={view === 'graph' ? 'nav-active nav-button' : 'nav-button'}
            href="/graph-traversal"
            onClick={(event) => followLink(event, 'graph')}
          >
            03 / Graphs
          </a>
          <a
            className={view === 'stack' ? 'nav-active nav-button' : 'nav-button'}
            href="/stacks"
            onClick={(event) => followLink(event, 'stack')}
          >
            04 / Stacks
          </a>
          <a
            className={view === 'trie' ? 'nav-active nav-button' : 'nav-button'}
            href="/tries"
            onClick={(event) => followLink(event, 'trie')}
          >
            05 / Tries
          </a>
        </nav>
        <span className="edition">
          An interactive field guide <span>— 2026 edition</span>
        </span>
      </header>

      {view === 'explore' ? (
        <Explore onOpenTopic={navigateTo} />
      ) : view === 'graph' ? (
        <GraphStudy />
      ) : view === 'search' ? (
        <SearchStudy />
      ) : view === 'stack' ? (
        <StackStudy />
      ) : view === 'trie' ? (
        <TrieStudy />
      ) : patternLessons[view] ? (
        <PatternStudy key={view} topic={patternLessons[view]} />
      ) : ['linked-lists', 'trees'].includes(view) ? (
        <StructureStudy key={view} topic={topics.find((topic) => topic.id === view)} />
      ) : view !== 'sorting' ? (
        <ConceptStudy key={view} topic={topics.find((topic) => topic.id === view)} />
      ) : (
        <main id="top" className="workspace">
          <div className="masthead">
            <div className="eyebrow">
              <span className="eyebrow-rule" /> FIELD NOTE 001{' '}
              <span className="eyebrow-dot">•</span> ORDER &amp; STRUCTURE
            </div>
            <div className="masthead-row">
              <div>
                <h1>Sorting</h1>
                <p className="lede">
                  <strong>Put values in a chosen order.</strong> Example: Show a shopper the lowest
                  prices first. Sort these eight values, then watch an algorithm do the same.
                </p>
              </div>
              <div className="chapter-index" aria-hidden="true">
                <span>01</span>
                <small>/ 20</small>
              </div>
            </div>
          </div>

          <div className="work-grid">
            <section
              className="stage-panel"
              aria-label={isField ? 'Sorting visualization' : 'Interactive card sorting problem'}
            >
              <div className="panel-heading">
                <span>
                  <span className="signal-dot" />{' '}
                  {isField
                    ? `${algorithm.name.toUpperCase()} / LIVE TRACE`
                    : 'YOUR ATTEMPT / LOW TO HIGH'}
                </span>
                <span>
                  {isField
                    ? `STEP ${String(stepIndex).padStart(2, '0')} / ${String(trace.length - 1).padStart(2, '0')}`
                    : `${moves} ${moves === 1 ? 'MOVE' : 'MOVES'}`}
                </span>
              </div>
              <div
                className="paper-stage sorting-stage"
                onPointerMove={(event) => {
                  if (
                    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
                    event.pointerType === 'touch'
                  )
                    return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                  event.currentTarget.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`);
                  event.currentTarget.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty('--tilt-y', '0deg');
                  event.currentTarget.style.setProperty('--tilt-x', '0deg');
                }}
              >
                <div className="paper-assembly">
                  <div className="paper-layer paper-layer-back" aria-hidden="true" />
                  <div className="paper-layer paper-layer-middle" aria-hidden="true" />
                  <div className="paper-layer paper-layer-front" aria-hidden="true" />
                  <div className="card-row">
                    {visibleValues.map((value, index) => (
                      <button
                        className={`paper-card ${selected === index && !isField ? 'is-selected' : ''} ${isField && step.active.includes(index) ? 'is-active' : ''} ${isField && step.settled.includes(index) ? 'is-settled' : ''}`}
                        type="button"
                        key={index}
                        onClick={() => chooseCard(index)}
                        aria-label={`Position ${index + 1}, value ${value}${selected === index ? ', selected' : ''}`}
                        aria-pressed={!isField && selected === index}
                        disabled={isField}
                      >
                        <span className="paper-card-edge" aria-hidden="true" />
                        <span className="card-value">{value}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {!isField && (
                  <div
                    className={sorted ? 'stage-result is-complete' : 'stage-result'}
                    aria-live="polite"
                  >
                    {sorted ? '✓ Sorted from smallest to largest' : 'Goal: smallest → largest'}
                  </div>
                )}
              </div>
              <div className="stage-toolbar">
                {!isField ? (
                  <>
                    <p className="sorting-feedback" aria-live="polite">
                      {sorted
                        ? 'Correct. Every value is now in order.'
                        : selected === null
                          ? 'Select two values to swap them.'
                          : `Selected ${cards[selected]}. Choose the value to swap with it.`}
                    </p>
                    <button className="quiet-button" type="button" onClick={shuffle}>
                      Shuffle cards <span>↻</span>
                    </button>
                  </>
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
                <span className="notes-number">01 / 20</span>
              </div>
              {!isField ? (
                <>
                  <span className="note-kicker">THE QUESTION</span>
                  <h2>Put every value from smallest to largest.</h2>
                  <p>
                    Select any two values to swap their positions. The page will tell you when the
                    full sequence is correct.
                  </p>
                  <div className="ink-note">
                    <span className="ink-note-icon">↗</span>
                    <span>
                      {sorted
                        ? `You sorted the values in ${moves} ${moves === 1 ? 'swap' : 'swaps'}. See how an algorithm reaches the same result.`
                        : 'A sorting algorithm makes each comparison and move according to a rule. Watch one run step by step.'}
                    </span>
                  </div>
                  <button type="button" className="primary-button" onClick={openField}>
                    Watch the algorithm <span aria-hidden="true">↗</span>
                  </button>
                  <button type="button" className="text-button" onClick={openField}>
                    Go straight to the steps
                  </button>
                </>
              ) : (
                <>
                  <label className="algorithm-select">
                    METHOD
                    <select
                      value={algorithmId}
                      onChange={(event) => {
                        setPlaying(false);
                        setStepIndex(0);
                        setAlgorithmId(event.target.value);
                      }}
                    >
                      {sortingAlgorithms.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="note-kicker">THE RULE / {algorithm.name.toUpperCase()}</span>
                  <h2>
                    <ExplainTerms>{algorithm.rule}</ExplainTerms>
                  </h2>
                  <p className="step-detail" aria-live="polite">
                    {step.detail}
                  </p>
                  <div className="metrics">
                    <div>
                      <strong>{step.comparisons}</strong>
                      <span>COMPARISONS</span>
                    </div>
                    <div>
                      <strong>{step.moves}</strong>
                      <span>MOVES</span>
                    </div>
                  </div>
                  <div className="code-note">
                    <div className="code-label">
                      THE PROCEDURE <span>PSEUDOCODE</span>
                    </div>
                    {algorithm.code.map((line, index) => (
                      <div
                        key={line}
                        className={`code-line ${step.line === index ? 'code-active' : ''}`}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <code>{line}</code>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="text-button back-link"
                    onClick={() => {
                      setPlaying(false);
                      setMode('problem');
                    }}
                  >
                    ← Return to the problem
                  </button>
                </>
              )}
            </aside>
          </div>
          <details className="sorting-reference">
            <summary>
              Methods worth knowing <span>10 SORTING APPROACHES ↗</span>
            </summary>
            <div className="method-list">
              {sortingTopic.methods.map(([name, explanation]) => (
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
              {sortingTopic.sources.map(([name, url]) => (
                <a key={url} href={url} target="_blank" rel="noreferrer">
                  {name} ↗
                </a>
              ))}
            </div>
          </details>
          <CodeWorkbook topicId="sorting" algorithmId={algorithmId} />
          <footer className="page-footer">
            <span>VIZME / ALGORITHMS MADE VISIBLE</span>
            <span>AN EXERCISE IN THINKING CLEARLY.</span>
          </footer>
        </main>
      )}
    </div>
  );
}

export default App;
