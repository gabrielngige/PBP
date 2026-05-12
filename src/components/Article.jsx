/**
 * Article Component
 * ──────────────────
 * Connected to: ArticleList (parent)
 *
 * Props:
 *   title   {string} — Headline of the post, shown in <h3>.
 *   date    {string} — Publication date, shown in <small>.
 *   preview {string} — Short excerpt, shown in <p>.
 *
 * The unique `key` prop is assigned by ArticleList, not here.
 * Renders a single blog post preview card inside an <article> element.
 */
import './Article.css';

function Article({ title, date, preview }) {
  return (
    <article className="article-card">
      {/* `date` prop — <small> for typographic hierarchy */}
      <small className="article-date">{date}</small>

      {/* `title` prop */}
      <h3 className="article-title">{title}</h3>

      {/* `preview` prop */}
      <p className="article-preview">{preview}</p>

      <span className="article-read-more">Read more →</span>
    </article>
  );
}

export default Article;
