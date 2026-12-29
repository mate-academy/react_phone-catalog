import { Link } from 'react-router-dom';
import './NotFoundPage.scss';

export function NotFoundPage() {
  return (
    <main className="not-found">
      <div className="container">
        <div className="not-found__content">
          <img
            className="not-found__image"
            src="/img/page-not-found.png"
            alt="404 — page not found"
          />

          <h1 className="not-found__title">Page not found</h1>
          <p className="not-found__text">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>

          <Link to="/" className="not-found__link">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
