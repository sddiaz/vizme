import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ExplainTerms from './ExplainTerms';
import { lessonGuides } from './lessonGuides';
import { practice } from './practice';
import { topics } from './topicCatalog';

test('explains highlighted terms by keyboard and click', () => {
  render(
    <p>
      <ExplainTerms>Use path compression to find the group’s root.</ExplainTerms>
    </p>,
  );
  const term = screen.getByRole('button', { name: 'path compression' });
  expect(term).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(term);
  expect(term).toHaveAttribute('aria-expanded', 'true');
  expect(document.getElementById(term.getAttribute('aria-describedby'))).toHaveTextContent(
    'leader',
  );
  fireEvent.blur(term);
  expect(term).toHaveAttribute('aria-expanded', 'false');
});

test('keeps the tooltip fully inside the viewport', () => {
  Object.defineProperty(document.documentElement, 'clientWidth', {
    configurable: true,
    value: 320,
  });
  window.innerHeight = 600;
  const rect = { left: 300, right: 340, top: 200, bottom: 220, width: 40, height: 20 };
  const restoreRects = vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([rect]);
  const restoreHeight = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(80);
  render(
    <p>
      <ExplainTerms>Pick a pivot.</ExplainTerms>
    </p>,
  );
  const term = screen.getByRole('button', { name: 'pivot' });
  fireEvent.mouseEnter(term.parentElement);
  const tip = document.getElementById(term.getAttribute('aria-describedby'));
  const left = parseFloat(tip.style.left);
  const width = parseFloat(tip.style.width);
  expect(left).toBeGreaterThanOrEqual(8);
  expect(left + width).toBeLessThanOrEqual(320 - 8);
  expect(parseFloat(tip.style.top)).toBeGreaterThanOrEqual(8);
  restoreRects.mockRestore();
  restoreHeight.mockRestore();
});

test('every lesson has complete guide content and practice', () => {
  for (const topic of topics) {
    const guide = lessonGuides[topic.id];
    expect(guide, topic.id).toBeDefined();
    for (const field of ['model', 'why']) expect(guide[field], topic.id).toBeTruthy();
    for (const field of ['mechanics', 'complexity', 'recognize', 'misconceptions'])
      expect(guide[field].length, `${topic.id}.${field}`).toBeGreaterThan(0);
    expect(practice[topic.id]?.length, `${topic.id} practice`).toBeGreaterThan(0);
    for (const problem of practice[topic.id]) {
      expect(problem, topic.id).toHaveLength(4);
      expect(['Easy', 'Medium', 'Hard']).toContain(problem[2]);
    }
  }
});

test('underlines a repeated term only the first time', () => {
  render(
    <p>
      <ExplainTerms>A stack holds plates. Each stack grows upward.</ExplainTerms>
    </p>,
  );
  expect(screen.getAllByRole('button', { name: /stack/i })).toHaveLength(1);
});
