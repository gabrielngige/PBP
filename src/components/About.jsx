/**
 * About Component
 * ────────────────
 * Connected to: App (parent)
 *
 * Props:
 *   image {string} — URL for the blog logo / author photo.
 *   about {string} — Short description of the blog or author.
 *
 * Renders an <aside> sidebar with an accessible logo image and bio text.
 * The <img> always uses alt="blog logo" for screen-reader compatibility.
 */
import './About.css';

function About({ image, about }) {
  return (
    <aside className="about-sidebar">
      <div className="about-image-wrap">
        {/* alt is fixed to "blog logo" — accessibility requirement */}
        <img className="about-image" src={image} alt="blog logo" />
      </div>

      <div className="about-content">
        <h2 className="about-heading">About</h2>
        {/* `about` prop renders here */}
        <p className="about-text">{about}</p>
      </div>
    </aside>
  );
}

export default About;
