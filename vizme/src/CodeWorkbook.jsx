import React, { useState } from 'react';
import { codeExamples } from './codeExamples';
import { sortingCode } from './sortingCode';
import { practiceFor } from './LessonGuide';

const languages = [
  { id: 'cpp', label: 'C++20' },
  { id: 'python', label: 'Python 3.10+' },
  { id: 'typescript', label: 'TypeScript' },
];

function Snippet({ code, label }) {
  const [copyState, setCopyState] = useState('Copy code');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState('Copied');
    } catch {
      setCopyState('Copy unavailable');
    }
  }
  return (
    <div className="interview-code-panel">
      <div className="interview-code-toolbar">
        <span>{label}</span>
        <button type="button" onClick={copy} aria-label={`Copy ${label} code`}>
          {copyState}
        </button>
      </div>
      <pre aria-label={`${label} source code`}>
        {code.split('\n').map((line, index) => (
          <span className="interview-code-line" key={index}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <code>{line || ' '}</code>
          </span>
        ))}
      </pre>
    </div>
  );
}

function Example({ example, language, languageLabel, keyPrefix }) {
  return (
    <>
      <div className="code-example-intro">
        <strong>{example.name}</strong>
        <span>{example.summary}</span>
      </div>
      <Snippet
        key={`${keyPrefix}-${language}`}
        code={example.code[language]}
        label={`${example.name} in ${languageLabel}`}
      />
    </>
  );
}

function PracticeLinks({ topicId }) {
  const problems = practiceFor(topicId);
  if (!problems.length) return null;
  return (
    <div className="practice-links">
      <h3>Practice on LeetCode</h3>
      <ul>
        {problems.map(([name, slug, difficulty, why]) => (
          <li key={slug} className="practice-item">
            <div className="practice-text">
              <a href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noreferrer">
                {name} ↗
              </a>
              <span>{why}</span>
            </div>
            <span className={`practice-difficulty practice-${difficulty.toLowerCase()}`}>
              {difficulty}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeWorkbook({ topicId, algorithmId }) {
  const [language, setLanguage] = useState('python');
  const base = codeExamples[topicId];
  const example =
    topicId === 'sorting' && sortingCode[algorithmId]
      ? { main: sortingCode[algorithmId], bonus: null }
      : topicId === 'sorting' && algorithmId === 'quick'
        ? { main: { ...base.bonus, name: 'Quick sort' }, bonus: null }
        : topicId === 'sorting' && algorithmId !== 'merge'
          ? { main: null, bonus: null }
          : topicId === 'sorting'
            ? { main: base.main, bonus: null }
            : base;
  const selected = languages.find((item) => item.id === language);
  return (
    <section className="code-workbook" aria-labelledby={`${topicId}-code-title`}>
      <div className="code-workbook-head">
        <div>
          <span className="note-kicker">THE INTERVIEW VERSION</span>
          <h2 id={`${topicId}-code-title`}>Read the code</h2>
          <p>An interview implementation of the idea above.</p>
        </div>
        <div className="code-language-tabs" role="tablist" aria-label="Code language">
          {languages.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={language === item.id}
              onClick={() => setLanguage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" aria-label={`${selected.label} examples`}>
        {example.main ? (
          <Example
            example={example.main}
            language={language}
            languageLabel={selected.label}
            keyPrefix={`${topicId}-main`}
          />
        ) : (
          <p className="code-unavailable">
            Code for the selected sorting method is coming soon. Choose Merge sort or Quick sort to
            see its implementation.
          </p>
        )}
        {example.bonus && (
          <div className="code-bonus">
            <div className="code-example-intro">
              <span className="note-kicker">BUILD IT YOURSELF</span>
            </div>
            <Example
              example={example.bonus}
              language={language}
              languageLabel={selected.label}
              keyPrefix={`${topicId}-bonus`}
            />
          </div>
        )}
      </div>
      <PracticeLinks topicId={topicId} />
    </section>
  );
}

export default CodeWorkbook;
