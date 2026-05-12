/**
 * ArticleList Component
 * ──────────────────────
 * Connected to: App (parent), Article (child)
 *
 * Props:
 *   posts {Array<{id, title, date, preview}>} — Array of post objects from App.
 *
 * Maps over `posts` and renders one <Article> per entry inside a <main>.
 * Each Article receives a unique `key` prop (post.id) for React reconciliation.
 */
import Article from './Article';
import './ArticleList.css';

function ArticleList({ posts }) {
  return (
    <main>
      <div className="article-list-header">
        <span className="article-list-label">Latest Posts</span>
        <span className="article-list-count">{posts.length} articles</span>
      </div>

      {/*
        key={post.id}  — unique per item; satisfies React's list reconciliation.
        All other fields forwarded as named props to Article.
      */}
      <div className="article-grid">
        {posts.map((post) => (
          <Article
            key={post.id}
            title={post.title}
            date={post.date}
            preview={post.preview}
          />
        ))}
      </div>
    </main>
  );
}

export default ArticleList;
