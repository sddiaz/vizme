import React, { useMemo, useState } from 'react';
import { topics } from './topicCatalog';

function Explore({ onOpenTopic }) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      [...topics]
        .sort((a, b) => (a.id === 'arrays' ? -1 : b.id === 'arrays' ? 1 : 0))
        .filter(
          (topic) =>
            !normalized ||
            [
              topic.name,
              topic.type,
              topic.problem,
              ...topic.tags,
              ...topic.methods.map(([name]) => name),
            ].some((value) => value.toLowerCase().includes(normalized)),
        ),
    [normalized],
  );

  function openTopic(event, topic) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    onOpenTopic(topic.id);
  }

  return (
    <main id="top" className="explore workspace">
      <div className="eyebrow">
        <span className="eyebrow-rule" /> AN INTERACTIVE FIELD GUIDE{' '}
        <span className="eyebrow-dot">•</span> DATA STRUCTURES &amp; ALGORITHMS
      </div>
      <div className="explore-intro">
        <div>
          <h1>Visualize and understand algorithms.</h1>
          <p className="lede">
            Search a topic, then explore the problem it solves and step through how the method
            works.{' '}
            <a href="/guide" onClick={(event) => openTopic(event, { id: 'guide' })}>
              New here? See how a lesson works ↗
            </a>
          </p>
        </div>
        <div className="explore-aside">
          BUILT FOR BEGINNER PROGRAMMERS
          <br />
          AND CURIOUS MINDS.<span>A CURATED INTERVIEW STUDY SET</span>
        </div>
      </div>
      <div className="search-block">
        <label htmlFor="topic-search">SEARCH TOPICS OR PROBLEMS</label>
        <div className="search-field">
          <span aria-hidden="true" className="search-icon">
            ⌕
          </span>
          <input
            id="topic-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “sorting”, “binary search”, or “dependencies”"
            autoComplete="off"
          />
          <span className="search-count">
            {results.length} / {topics.length}
          </span>
        </div>
        <div className="search-suggestions">
          <span>EXPLORE</span>
          {['sorting', 'binary search', 'graph', 'dependencies'].map((term) => (
            <button key={term} type="button" onClick={() => setQuery(term)}>
              {term} ↗
            </button>
          ))}
        </div>
      </div>
      <div className="catalog-heading">
        <h2>Field notes</h2>
        <span>{normalized ? `RESULTS FOR “${query.trim()}”` : 'SELECT A SUBJECT TO BEGIN'}</span>
      </div>
      {results.length === 0 ? (
        <div className="empty-results">
          <strong>No matching field notes.</strong>
          <p>Try an algorithm, data structure, or problem such as “route” or “lookup”.</p>
          <button type="button" className="text-button" onClick={() => setQuery('')}>
            Show all topics
          </button>
        </div>
      ) : (
        <div className="topic-grid">
          {results.map((topic) => (
            <a
              href={`/${topic.id}`}
              key={topic.id}
              className="topic-card"
              onClick={(event) => openTopic(event, topic)}
              aria-label={`Open ${topic.name}: ${topic.problem}`}
            >
              <span className="topic-meta">
                <span>
                  {String(topics.indexOf(topic) + 1).padStart(2, '0')} / {topic.type}
                </span>
                <span>{topic.status}</span>
              </span>
              <strong>{topic.name}</strong>
              <span className="topic-problem">{topic.problem}</span>
              <span className="topic-bottom">
                <span>{topic.tags.slice(0, 3).join('  ·  ')}</span>
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      )}
      <div className="catalog-footer">
        <span>START WITH A QUESTION. LEAVE WITH A METHOD.</span>
        <span>VIZME / 2026</span>
      </div>
    </main>
  );
}

export default Explore;
