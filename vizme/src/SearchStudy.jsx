import React, { useEffect, useMemo, useState } from 'react';
import CodeWorkbook from './CodeWorkbook';
import ExplainTerms from './ExplainTerms';
import { LessonDeepDive, LessonIntro } from './LessonGuide';
import { ChoiceChips, ModeSwitch, useCursorGoal } from './StudyControls';
import { topics } from './topicCatalog';
import { catalogValues, catalogTarget, createSearchTrace, evaluateGuesses } from './searchTrace';

const topic = topics.find((item) => item.id === 'searching');
const missingTarget = 15;
const targetOptions = [...catalogValues, [missingTarget, `${missingTarget} (missing)`]];
const maxBinaryLooks = Math.floor(Math.log2(catalogValues.length)) + 1;

function guessMessage(values, target, guesses, result) {
  if (!guesses.length)
    return `Each card hides a number, and the cards are sorted from smallest to largest. Open as few cards as possible to find ${target}. Tip: start in the middle.`;
  const last = guesses[guesses.length - 1];
  const value = values[last];
  const looks = `${guesses.length} ${guesses.length === 1 ? 'look' : 'looks'}`;
  if (result.found !== null)
    return `Found ${target} in ${looks}. Binary search never needs more than ${maxBinaryLooks} looks for ${values.length} cards.`;
  if (!result.remaining.length)
    return `${value} is not ${target}, and no cards are left that could hold it. You proved ${target} is missing in ${looks}, without opening every card.`;
  const side = value < target ? 'smaller' : 'larger';
  const direction = value < target ? 'to its left' : 'to its right';
  return `Card ${last + 1} holds ${value}, which is ${side} than ${target}. The list is sorted, so every card ${direction} is ${side} too: they are ruled out. ${result.remaining.length} ${result.remaining.length === 1 ? 'card' : 'cards'} could still hold ${target}.`;
}

function SearchStudy() {
  const [mode, setMode] = useState('try');
  const [method, setMethod] = useState('binary');
  const [target, setTarget] = useState(catalogTarget);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [guesses, setGuesses] = useState([]);
  const trace = useMemo(() => createSearchTrace(method, catalogValues, target), [method, target]);
  const step = trace[stepIndex];
  const result = evaluateGuesses(catalogValues, target, guesses);
  const watchRevealed = new Set(
    trace
      .slice(0, stepIndex + 1)
      .map((item) => item.active)
      .filter((index) => index !== null),
  );
  const finished = result.found !== null || !result.remaining.length;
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
  function restart() {
    setPlaying(false);
    setStepIndex(0);
    setGuesses([]);
  }
  function chooseTarget(value) {
    setTarget(value);
    restart();
  }
  function openCard(index) {
    if (finished || guesses.includes(index) || result.eliminated.has(index)) return;
    setGuesses((current) => [...current, index]);
  }
  const isTry = mode === 'try';
  const goal = useCursorGoal(
    !isTry
      ? `Press ▶ Play or → to watch the computer look for ${target}`
      : result.found !== null
        ? `You found ${target}! Pick another number to search again.`
        : finished
          ? `${target} is not here. Pick another number to search again.`
          : `Find ${target}. Click a card to open it.`,
  );
  const eliminated = isTry ? result.eliminated : new Set(step.eliminated);
  const revealed = isTry ? new Set(guesses) : watchRevealed;
  const foundIndex = isTry ? result.found : step.found ? step.active : null;
  const activeIndex = isTry ? guesses[guesses.length - 1] : step.active;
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
            <ExplainTerms>{`You can glance at a list and spot a number, but a computer cannot. It has to open one position at a time and read what is inside. Here, every card is face down. Find ${target} by opening as few cards as possible.`}</ExplainTerms>
          </p>
        </div>
        <div className="chapter-index" aria-hidden="true">
          <span>02</span>
          <small>/ 20</small>
        </div>
      </div>
      <LessonIntro topicId="searching" />
      <div className="work-grid">
        <section className="stage-panel" aria-label="Search visualization">
          <div className="panel-heading">
            <span>
              <span className="signal-dot" />{' '}
              {isTry ? 'TRY IT YOURSELF' : `${method.toUpperCase()} SEARCH / STEP BY STEP`}
            </span>
            <span>
              {isTry
                ? `LOOKS ${String(guesses.length).padStart(2, '0')}`
                : `STEP ${String(stepIndex).padStart(2, '0')} / ${String(trace.length - 1).padStart(2, '0')}`}
            </span>
          </div>
          <div className="paper-stage search-stage" {...goal.handlers}>
            {goal.overlay}
            <div className="stage-backdrop" aria-hidden="true">
              <span>V / 002</span>
              <span>CATALOG STUDY</span>
            </div>
            <div className="paper-assembly">
              <div className="paper-layer paper-layer-back" aria-hidden="true" />
              <div className="paper-layer paper-layer-middle" aria-hidden="true" />
              <div className="paper-layer paper-layer-front" aria-hidden="true" />
              <div className="card-row search-card-row">
                {catalogValues.map((value, index) => {
                  const shown = revealed.has(index);
                  const out = eliminated.has(index);
                  const className = `paper-card search-card ${shown ? '' : 'is-hidden'} ${activeIndex === index ? 'is-active' : ''} ${out ? 'is-eliminated' : ''} ${foundIndex === index ? 'is-found' : ''}`;
                  const label = `Card ${index + 1}: ${shown ? `holds ${value}` : 'face down'}${out ? ', ruled out' : ''}`;
                  return isTry ? (
                    <button
                      key={value}
                      type="button"
                      className={className}
                      onClick={() => openCard(index)}
                      disabled={finished || shown || out}
                      aria-label={label}
                    >
                      <span className="search-card-position">{index + 1}</span>
                      <span className="card-value">{shown ? value : '?'}</span>
                    </button>
                  ) : (
                    <div key={value} className={className} aria-label={label}>
                      <span className="search-card-position">{index + 1}</span>
                      <span className="card-value">{shown ? value : '?'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="stage-caption">
              <span>FIG. 02</span>
              <span>
                Sorted, face-down cards / looking for {target}
                {isTry ? ' / click a card to open it' : ''}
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
            <span className="notes-number">02 / 20</span>
          </div>
          <div className="study-controls">
            <ModeSwitch
              mode={mode}
              onChange={(value) => {
                setMode(value);
                restart();
              }}
            />
            <ChoiceChips
              label="LOOK FOR"
              options={targetOptions}
              value={target}
              onChange={chooseTarget}
            />
            {!isTry && (
              <label className="algorithm-select">
                METHOD
                <select
                  value={method}
                  onChange={(event) => {
                    setMethod(event.target.value);
                    restart();
                  }}
                >
                  <option value="binary">Binary search</option>
                  <option value="linear">Linear search</option>
                </select>
              </label>
            )}
          </div>
          <span className="note-kicker">
            THE RULE / {isTry || method === 'binary' ? 'BINARY SEARCH' : 'LINEAR SEARCH'}
          </span>
          <h2>
            {isTry || method === 'binary'
              ? 'Open the middle card. Rule out the half that cannot hold the target.'
              : 'Open cards one after another from the start.'}
          </h2>
          <p className="step-detail" aria-live="polite">
            <ExplainTerms>
              {isTry ? guessMessage(catalogValues, target, guesses, result) : step.detail}
            </ExplainTerms>
          </p>
          <div className="metrics">
            <div>
              <strong>{isTry ? guesses.length : step.comparisons}</strong>
              <span>CARDS OPENED</span>
            </div>
            <div>
              <strong>
                {isTry
                  ? result.found !== null
                    ? 1
                    : result.remaining.length
                  : catalogValues.length - step.eliminated.length}
              </strong>
              <span>COULD STILL HOLD IT</span>
            </div>
          </div>
          <p className="graph-complexity">
            Binary search only works because the cards are sorted. It needs at most {maxBinaryLooks}{' '}
            looks for these {catalogValues.length} cards, and only about 20 for a million. Linear
            search may need to open every card.
          </p>
        </aside>
      </div>
      <LessonDeepDive topicId="searching" />
      <CodeWorkbook topicId="searching" />
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>SEARCHING / LINEAR &amp; BINARY</span>
      </footer>
    </main>
  );
}
export default SearchStudy;
