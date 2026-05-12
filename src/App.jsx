/**
 * App Component — Root of the component tree
 * ────────────────────────────────────────────
 * Component tree:
 *   App
 *   ├── Header      (name)
 *   ├── ArticleList (posts)
 *   │   └── Article (title, date, preview) × N
 *   └── About       (image, about)
 *
 * All blog data lives here. To personalise the blog, edit only
 * `blogConfig` and the `posts` array — nothing else needs changing.
 */
import Header from './components/Header';
import About from './components/About';
import ArticleList from './components/ArticleList';
import './App.css';

/* ── Blog configuration ─────────────────────────────────────────────── */
const blogConfig = {
  name: 'Meridian',
  about:
    'A blog about software craft, creative writing, and the ideas that live at their intersection. Written by a developer who still reads physical books.',
  image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80',
};

/* ── Posts — add / remove / edit freely ────────────────────────────── */
const posts = [
  {
    id: 1,
    title: 'The Unreasonable Effectiveness of Plain Text',
    date: 'May 6, 2026',
    preview:
      'Thirty years on, plain text files have outlived a dozen proprietary formats. There is something quietly radical about a technology whose greatest virtue is its refusal to be clever.',
  },
  {
    id: 2,
    title: 'On Writing Functions as if Someone Will Read Them',
    date: 'April 22, 2026',
    preview:
      'Code is read far more often than it is written. A function name is a promise to the reader — one you should keep even when the deadline is tomorrow morning.',
  },
  {
    id: 3,
    title: 'Why I Switched Back to a Paper Notebook',
    date: 'April 8, 2026',
    preview:
      'After three years of digital-first everything, a cheap spiral notebook sitting on my desk became the most useful productivity tool I own. Here is why that surprised me.',
  },
  {
    id: 4,
    title: 'Notes on Learning a Second Language at Thirty-Two',
    date: 'March 19, 2026',
    preview:
      "Beginner's mind is not a metaphor. Sitting in a classroom again, struggling with gender agreement in Swahili, I remembered what it felt like to not yet know something.",
  },
  {
    id: 5,
    title: 'The Problem With "Best Practices"',
    date: 'February 28, 2026',
    preview:
      "Best practices travel well across teams but age poorly across years. What the industry agreed on in 2018 may now be the thing you're trying to undo.",
  },
];

function App() {
  return (
    <div className="app">
      {/* Header receives the blog name as a prop */}
      <Header name={blogConfig.name} />

      <div className="app-body">
        {/* ArticleList receives the full posts array */}
        <ArticleList posts={posts} />

        {/* About receives image URL and bio text */}
        <About image={blogConfig.image} about={blogConfig.about} />
      </div>

      <footer className="app-footer">
        <span>© {new Date().getFullYear()} {blogConfig.name}</span>
        <span className="footer-dot">·</span>
        <span>Built with React</span>
      </footer>
    </div>
  );
}

export default App;
