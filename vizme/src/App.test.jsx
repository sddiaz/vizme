import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { topics } from './topicCatalog';

beforeEach(() => window.history.replaceState(null, '', '/'));

test('search finds methods and the sorting guide stays interactive', () => {
  render(<App />);
  expect(screen.getByText('Visualize and understand algorithms.')).toBeInTheDocument();
  const search = screen.getByRole('searchbox', { name: /search topics or problems/i });
  fireEvent.change(search, { target: { value: 'radix' } });
  expect(screen.getByRole('link', { name: /open sorting/i })).toBeInTheDocument();
  fireEvent.change(search, { target: { value: 'monotonic' } });
  expect(screen.getByRole('link', { name: /open stacks & queues/i })).toBeInTheDocument();
  fireEvent.change(search, { target: { value: 'radix' } });
  fireEvent.click(screen.getByRole('link', { name: /open sorting/i }));
  expect(screen.getByText('Sorting')).toBeInTheDocument();
  fireEvent.click(screen.getByText(/methods worth knowing/i));
  expect(screen.getByText('Radix sort')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /watch the algorithm/i }));
  fireEvent.click(screen.getByRole('button', { name: 'Next step' }));
  expect(screen.getByText('1', { selector: '.metrics strong' })).toBeInTheDocument();
});

test('graph traversal opens from the topic index', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open graph traversal/i }));
  expect(screen.getByText('Graph traversal')).toBeInTheDocument();
  expect(screen.getByRole('combobox', { name: 'METHOD' })).toBeInTheDocument();
});

test('searching opens from the topic index', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open searching/i }));
  expect(screen.getByText('Searching')).toBeInTheDocument();
});

test('monotonic stack study opens from the topic index', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open stacks & queues/i }));
  expect(screen.getByText('Stacks & queues')).toBeInTheDocument();
});

test('trie prefix study opens from the topic index', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open tries/i }));
  expect(screen.getByRole('heading', { name: 'Tries', level: 1 })).toBeInTheDocument();
});

test('manual sorting announces completion after the last swap', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open sorting/i }));
  const swap = (left, right) => {
    fireEvent.click(screen.getByLabelText(left));
    fireEvent.click(screen.getByLabelText(right));
  };
  swap(/position 1, value 6/i, /position 6, value 1/i);
  swap(/position 3, value 8/i, /position 4, value 3/i);
  swap(/position 4, value 8/i, /position 8, value 4/i);
  swap(/position 5, value 7/i, /position 7, value 5/i);
  expect(screen.getByText('✓ Sorted from smallest to largest')).toBeInTheDocument();
  expect(screen.getByText('Correct. Every value is now in order.')).toBeInTheDocument();
});

test('topic links have stable paths and browser history restores the previous topic', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /open graph traversal/i }));
  expect(window.location.pathname).toBe('/graph-traversal');
  expect(screen.getByRole('heading', { name: 'Graph traversal', level: 1 })).toBeInTheDocument();
  window.history.pushState(null, '', '/sorting');
  fireEvent.popState(window);
  expect(screen.getByRole('heading', { name: 'Sorting', level: 1 })).toBeInTheDocument();
});

test('direct topic paths open their topic after refresh', () => {
  window.history.replaceState(null, '', '/hash-tables');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hash tables', level: 1 })).toBeInTheDocument();
  expect(screen.getByText(/contacts app shows Maya/i)).toBeInTheDocument();
});

test.each(topics.map((topic) => [topic.id, topic.name]))(
  'direct route /%s renders the %s study',
  (id, name) => {
    window.history.replaceState(null, '', `/${id}`);
    render(<App />);
    expect(screen.getByRole('heading', { name, level: 1 })).toBeInTheDocument();
    if (id === 'sorting')
      expect(screen.getByRole('button', { name: /watch the algorithm/i })).toBeInTheDocument();
    else
      expect(
        screen.queryByRole('slider', { name: 'Trace step' }) ||
          screen.queryByRole('button', { name: /start over/i }),
      ).toBeInTheDocument();
  },
);

test('the how-it-works tour opens from the navigation and links to lessons', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'How it works' }));
  expect(window.location.pathname).toBe('/guide');
  expect(
    screen.getByRole('heading', { name: 'How a Vizme lesson works.', level: 1 }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Binary trees ↗' }));
  expect(screen.getByRole('heading', { name: 'Binary trees', level: 1 })).toBeInTheDocument();
});

test('searching starts hands-on: opening a card reveals its value', () => {
  window.history.replaceState(null, '', '/searching');
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Card 5: face down' }));
  expect(screen.getByRole('button', { name: /Card 5: holds 13/ })).toBeInTheDocument();
});

test('interview code switches languages', () => {
  window.history.replaceState(null, '', '/stacks');
  render(<App />);
  expect(
    screen.getByLabelText('Monotonic stack: next warmer day in Python 3.10+ source code'),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'C++20' }));
  expect(
    screen.getByLabelText('Monotonic stack: next warmer day in C++20 source code'),
  ).toBeInTheDocument();
});
