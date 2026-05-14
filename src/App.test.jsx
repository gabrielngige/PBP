/**
 * App.test.jsx — Jest + React Testing Library
 * ─────────────────────────────────────────────
 * Tests every component for correct prop-based rendering.
 *
 * Coverage:
 *   Header      — name prop appears in h1; updates on re-render
 *   About       — image src, alt="blog logo", about text
 *   Article     — title in h3, date in <small>, preview in <p>
 *   ArticleList — correct article count, correct titles, handles empty array
 *   App         — integration: header / main / aside present, data visible
 */

import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Header      from './components/Header';
import About       from './components/About';
import Article     from './components/Article';
import ArticleList from './components/ArticleList';
import App         from './App';

/* ── Shared fixtures ──────────────────────────────────────────────────── */
const MOCK_POSTS = [
  { id: 1, title: 'First Post',  date: 'Jan 1, 2026',  preview: 'Preview one.'  },
  { id: 2, title: 'Second Post', date: 'Feb 14, 2026', preview: 'Preview two.'  },
  { id: 3, title: 'Third Post',  date: 'Mar 3, 2026',  preview: 'Preview three.'},
];

/* ══════════════════════════════════════════════════════════════════════════
   Header
   ══════════════════════════════════════════════════════════════════════════ */
describe('Header', () => {
  test('renders the blog name in an h1', () => {
    render(<Header name="My Blog" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('My Blog');
  });

  test('renders inside a <header> element', () => {
    const { container } = render(<Header name="My Blog" />);
    expect(container.querySelector('header')).not.toBeNull();
  });

  test('updates when a different name prop is provided', () => {
    const { rerender } = render(<Header name="Version One" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Version One');
    rerender(<Header name="Version Two" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Version Two');
  });
});

/* ══════════════════════════════════════════════════════════════════════════
   About
   ══════════════════════════════════════════════════════════════════════════ */
describe('About', () => {
  const props = {
    image: 'https://example.com/logo.png',
    about: 'A blog about craft and code.',
  };

  test('renders inside an <aside> element', () => {
    const { container } = render(<About {...props} />);
    expect(container.querySelector('aside')).not.toBeNull();
  });

  test('img src matches the image prop', () => {
    render(<About {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', props.image);
  });

  test('img has alt="blog logo" for accessibility', () => {
    render(<About {...props} />);
    expect(screen.getByAltText('blog logo')).toBeInTheDocument();
  });

  test('renders the about text in a <p>', () => {
    render(<About {...props} />);
    expect(screen.getByText(props.about)).toBeInTheDocument();
  });

  test('about text updates when prop changes', () => {
    const { rerender } = render(<About {...props} />);
    expect(screen.getByText(props.about)).toBeInTheDocument();
    rerender(<About {...props} about="Updated bio text." />);
    expect(screen.getByText('Updated bio text.')).toBeInTheDocument();
  });
});

/* ══════════════════════════════════════════════════════════════════════════
   Article
   ══════════════════════════════════════════════════════════════════════════ */
describe('Article', () => {
  const props = {
    title:   'Test Article Title',
    date:    'March 15, 2026',
    preview: 'A short teaser for the article.',
  };

  test('renders inside an <article> element', () => {
    const { container } = render(<Article {...props} />);
    expect(container.querySelector('article')).not.toBeNull();
  });

  test('title renders in an h3', () => {
    render(<Article {...props} />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(props.title);
  });

  test('date renders inside a <small> element', () => {
    const { container } = render(<Article {...props} />);
    const small = container.querySelector('small');
    expect(small).not.toBeNull();
    expect(small).toHaveTextContent(props.date);
  });

  test('preview renders in a <p>', () => {
    render(<Article {...props} />);
    expect(screen.getByText(props.preview)).toBeInTheDocument();
  });

  test('title updates when prop changes', () => {
    const { rerender } = render(<Article {...props} />);
    rerender(<Article {...props} title="Updated Title" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Updated Title');
  });
});

/* ══════════════════════════════════════════════════════════════════════════
   ArticleList
   ══════════════════════════════════════════════════════════════════════════ */
describe('ArticleList', () => {
  test('renders inside a <main> element', () => {
    const { container } = render(<ArticleList posts={MOCK_POSTS} />);
    expect(container.querySelector('main')).not.toBeNull();
  });

  test('renders one Article per post in the array', () => {
    render(<ArticleList posts={MOCK_POSTS} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(MOCK_POSTS.length);
  });

  test('renders the correct title for each post', () => {
    render(<ArticleList posts={MOCK_POSTS} />);
    MOCK_POSTS.forEach(({ title }) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  test('shows article count in the header', () => {
    render(<ArticleList posts={MOCK_POSTS} />);
    expect(screen.getByText(`${MOCK_POSTS.length} articles`)).toBeInTheDocument();
  });

  test('renders zero articles when posts array is empty', () => {
    render(<ArticleList posts={[]} />);
    expect(screen.queryAllByRole('heading', { level: 3 })).toHaveLength(0);
  });

  test('shows "0 articles" count when posts is empty', () => {
    render(<ArticleList posts={[]} />);
    expect(screen.getByText('0 articles')).toBeInTheDocument();
  });

  test('updates when posts prop changes', () => {
    const { rerender } = render(<ArticleList posts={MOCK_POSTS} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
    rerender(<ArticleList posts={[MOCK_POSTS[0]]} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);
  });
});

/* ══════════════════════════════════════════════════════════════════════════
   App — integration
   ══════════════════════════════════════════════════════════════════════════ */
describe('App (integration)', () => {
  test('renders a <header> for the site banner', () => {
    const { container } = render(<App />);
    expect(container.querySelector('header')).not.toBeNull();
  });

  test('renders a <main> for the article feed', () => {
    const { container } = render(<App />);
    expect(container.querySelector('main')).not.toBeNull();
  });

  test('renders an <aside> for the about sidebar', () => {
    const { container } = render(<App />);
    expect(container.querySelector('aside')).not.toBeNull();
  });

  test('renders the blog name in the h1', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  test('renders at least one article', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBeGreaterThan(0);
  });

  test('about image has alt="blog logo"', () => {
    render(<App />);
    expect(screen.getByAltText('blog logo')).toBeInTheDocument();
  });

  test('renders a footer', () => {
    const { container } = render(<App />);
    expect(container.querySelector('footer')).not.toBeNull();
  });
});
