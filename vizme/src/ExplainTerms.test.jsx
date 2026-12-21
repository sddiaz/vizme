import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ExplainTerms from './ExplainTerms';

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
