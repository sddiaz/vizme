import React from 'react';
import ExplainTerms from './ExplainTerms';
import { lessonGuides } from './lessonGuides';
import { practice } from './practice';
import { topics } from './topicCatalog';

const example = topics.find((topic) => topic.id === 'searching');
const exampleGuide = lessonGuides.searching;
const examplePractice = practice.searching;

const parts = [
  {
    title: 'The question',
    what: 'Every lesson opens with one plain question and a real-world example, so you know what problem the method solves before you meet the method.',
    sample: (
      <p>
        <strong>{example.problem}</strong> <ExplainTerms>{example.context}</ExplainTerms>
      </p>
    ),
  },
  {
    title: 'Before you watch',
    what: 'A mental model (an everyday picture of the idea) and the moving parts: the few terms you need, each explained in one line.',
    sample: (
      <p>
        <ExplainTerms>{exampleGuide.model}</ExplainTerms>
      </p>
    ),
  },
  {
    title: 'Try it yourself',
    what: 'The interactive picture. Hover over it to see your goal in plain words, then click, type, or pick options beside it. If you would rather watch first, switch to “Show me how” and press ▶ Play.',
    sample: (
      <p>
        In Searching, every card is face down. Your goal: find a number by opening as few cards as
        possible. Each card you open tells you which other cards can be ruled out.
      </p>
    ),
  },
  {
    title: 'Field notes',
    what: 'Next to the picture: the rule in one sentence, and a running note that explains what just happened after every click or step.',
    sample: (
      <p>
        “Card 5 holds 13, which is smaller than 20. The list is sorted, so every card to its left is
        smaller too: they are ruled out.”
      </p>
    ),
  },
  {
    title: 'After you watch',
    what: 'Why the method is correct, what it costs compared with simpler approaches, when to reach for it in an interview, and the mistakes people commonly make.',
    sample: (
      <p>
        <ExplainTerms>{exampleGuide.why}</ExplainTerms>
      </p>
    ),
  },
  {
    title: 'Methods worth knowing',
    what: 'Close relatives of the main method, each in one line, so you can recognize the family when a problem looks slightly different.',
    sample: <p>{example.methods.map(([name]) => name).join(' · ')}</p>,
  },
  {
    title: 'Read the code',
    what: 'A short interview-style implementation in Python, C++, or TypeScript. Some lessons add a “Build it yourself” version that avoids library shortcuts.',
    sample: (
      <pre className="tour-code">
        {`lo, hi = 0, len(a) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    ...`}
      </pre>
    ),
  },
  {
    title: 'Practice',
    what: 'Real LeetCode problems that use the same idea, ordered from easiest to hardest, each with a one-line description of what it asks.',
    sample: (
      <ul className="tour-practice">
        {examplePractice.slice(0, 3).map(([name, , difficulty, why]) => (
          <li key={name}>
            <span>
              <strong>{name}</strong> {why}
            </span>
            <span className={`practice-difficulty practice-${difficulty.toLowerCase()}`}>
              {difficulty}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
];

const bigO = [
  ['O(1)', 'The same work at any size', 'Reading one item by its position'],
  ['O(log n)', 'Doubling the input adds about one step', 'Binary search'],
  ['O(n)', 'Double the input, double the work', 'Checking every item once'],
  ['O(n log n)', 'A little more than O(n)', 'Good sorting methods'],
  ['O(n²)', 'Double the input, four times the work', 'Comparing every pair'],
];

const groups = [
  ['Data structure', 'Ways to organize information.'],
  ['Algorithm', 'Step-by-step methods for processing information.'],
  ['Pattern', 'Reusable approaches to a whole family of problems.'],
];

export default function LessonTour({ onOpenTopic }) {
  function open(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    onOpenTopic(id);
  }
  return (
    <main id="top" className="workspace tour">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> HOW IT WORKS <span className="eyebrow-dot">•</span> A TOUR
        OF ONE LESSON
      </div>
      <div className="masthead-row">
        <div>
          <h1>How a Vizme lesson works.</h1>
          <p className="lede">
            Every lesson follows the same path: from a real problem, to a picture you can play with,
            to code you can write yourself. Here is what each part is for, using{' '}
            <a href="/searching" onClick={(event) => open(event, 'searching')}>
              Searching
            </a>{' '}
            as the example.
          </p>
        </div>
      </div>

      <ol className="tour-steps">
        {parts.map((part, index) => (
          <li key={part.title} className="tour-step">
            <span className="tour-number">{String(index + 1).padStart(2, '0')}</span>
            <div className="tour-body">
              <h2>{part.title}</h2>
              <p>{part.what}</p>
            </div>
            <div className="tour-sample">
              <span className="note-kicker">FROM THE SEARCHING LESSON</span>
              {part.sample}
            </div>
          </li>
        ))}
      </ol>

      <section className="tour-panel">
        <div>
          <span className="note-kicker">TWO SMALL HELPERS</span>
          <h2>Underlined words and cost labels</h2>
          <p>
            <ExplainTerms>
              Words like sliding window or hash table are underlined. Hover over them, or tap them
              on a phone, for a plain definition.
            </ExplainTerms>
          </p>
          <p>
            Costs are written in Big-O notation, which describes how the work grows as the input
            grows. You only need these five:
          </p>
        </div>
        <table className="guide-table guide-cost">
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">What it means</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            {bigO.map(([label, meaning, sample]) => (
              <tr key={label}>
                <td>{label}</td>
                <th scope="row">{meaning}</th>
                <th scope="row">{sample}</th>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="tour-map">
        <div className="catalog-heading">
          <h2>Pick a lesson</h2>
          <span>NEW HERE? START WITH SEARCHING</span>
        </div>
        <div className="tour-groups">
          {groups.map(([type, description]) => (
            <div key={type} className="tour-group">
              <h3>{type}s</h3>
              <p>{description}</p>
              <ul>
                {topics
                  .filter((topic) => topic.type === type)
                  .map((topic) => (
                    <li key={topic.id}>
                      <a href={`/${topic.id}`} onClick={(event) => open(event, topic.id)}>
                        {topic.name} ↗
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <footer className="page-footer">
        <span>VIZME / ALGORITHMS MADE VISIBLE</span>
        <span>HOW IT WORKS</span>
      </footer>
    </main>
  );
}
