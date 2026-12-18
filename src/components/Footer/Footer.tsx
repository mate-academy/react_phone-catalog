import './Footer.scss';
export const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <a href="/" className="footer-logo" aria-label="NICE GADGETS home">
        <img src="/img/logo.svg" alt="NICE👌 GADGETS" className="brand-logo" />
      </a>

      <nav className="footer-links" aria-label="Footer navigation">
        <a
          href="https://github.com/mate-academy/react_phone_catalog"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB
        </a>

        <a href="mailto:contact@example.com">CONTACTS</a>

        <span>RIGHTS</span>
      </nav>

      <button
        className="back-to-top"
        type="button"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          })
        }
      >
        <span className="back-to-top-text">Back to top</span>
        <span className="back-to-top-icon" aria-hidden="true">
          ↑
        </span>
      </button>
    </div>
  </footer>
);
