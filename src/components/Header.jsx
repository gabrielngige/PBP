/**
 * Header Component
 * ─────────────────
 * Connected to: App (parent)
 *
 * Props:
 *   name {string} — The blog title, displayed in the <h1>.
 *
 * Renders a full-width <header> banner with the blog name passed as a prop.
 */
import './Header.css';

function Header({ name }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <p className="header-eyebrow">✦ personal blog ✦</p>
        {/* `name` prop renders here — change it in App.jsx */}
        <h1 className="header-title">{name}</h1>
        <div className="header-rule" />
      </div>
    </header>
  );
}

export default Header;
