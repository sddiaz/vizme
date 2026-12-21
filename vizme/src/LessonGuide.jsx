import React from 'react';
import ExplainTerms, { GlossaryTerm } from './ExplainTerms';
import { lessonGuides } from './lessonGuides';
import { practice } from './practice';

function Explained({ text }) {
  return <ExplainTerms>{text}</ExplainTerms>;
}

function BulletList({ items }) {
  return (
    <ul className="guide-list">
      {items.map((item) => (
        <li key={item}>
          <Explained text={item} />
        </li>
      ))}
    </ul>
  );
}

function SmallTable({ table }) {
  return (
    <table className="guide-table">
      <caption>{table.caption}</caption>
      <thead>
        <tr>
          {table.head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.join('|')}>
            {row.map((cell, index) => (
              <td key={index}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Sections 2–3 of the lesson framework: shown before the visualization.
export function LessonIntro({ topicId }) {
  const guide = lessonGuides[topicId];
  if (!guide) return null;
  return (
    <section className="lesson-guide lesson-guide-intro" aria-label="Before you watch">
      <span className="note-kicker">BEFORE YOU WATCH</span>
      <div className="guide-columns">
        <div className="guide-block">
          <h2>The mental model</h2>
          <p>
            <Explained text={guide.model} />
          </p>
        </div>
        <div className="guide-block">
          <h2>The moving parts</h2>
          <BulletList items={guide.mechanics} />
        </div>
      </div>
      {guide.tables && (
        <div className="guide-tables">
          {guide.tables.map((table) => (
            <SmallTable key={table.caption} table={table} />
          ))}
        </div>
      )}
    </section>
  );
}

// Sections 5–7 plus common mistakes: shown after the visualization.
export function LessonDeepDive({ topicId }) {
  const guide = lessonGuides[topicId];
  if (!guide) return null;
  return (
    <section className="lesson-guide lesson-guide-after" aria-label="After you watch">
      <span className="note-kicker">AFTER YOU WATCH</span>
      <div className="guide-columns">
        <div className="guide-block">
          <h2>Why it works</h2>
          <p>
            <Explained text={guide.why} />
          </p>
        </div>
        <div className="guide-block">
          <h2>What it costs</h2>
          <table className="guide-table guide-cost">
            <caption>
              Time and extra memory, written in{' '}
              <GlossaryTerm term="big-o">Big-O notation</GlossaryTerm>
            </caption>
            <thead>
              <tr>
                <th scope="col">Approach</th>
                <th scope="col">Time</th>
                <th scope="col">Extra space</th>
              </tr>
            </thead>
            <tbody>
              {guide.complexity.map(([approach, time, space]) => (
                <tr key={approach}>
                  <th scope="row">{approach}</th>
                  <td>{time}</td>
                  <td>{space}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {guide.complexityNote && (
            <p className="guide-note">
              <Explained text={guide.complexityNote} />
            </p>
          )}
        </div>
      </div>
      {guide.aside && (
        <div className="guide-aside">
          <h2>{guide.aside.title}</h2>
          {guide.aside.body.map((paragraph) => (
            <p key={paragraph}>
              <Explained text={paragraph} />
            </p>
          ))}
        </div>
      )}
      <div className="guide-columns">
        <div className="guide-block">
          <h2>When to reach for it</h2>
          <BulletList items={guide.recognize} />
        </div>
        <div className="guide-block">
          <h2>Common mistakes</h2>
          <BulletList items={guide.misconceptions} />
        </div>
      </div>
    </section>
  );
}

export function practiceFor(topicId) {
  return practice[topicId] ?? [];
}
