import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <main className="container page not-found">
      <img src="/img/page-not-found.png" alt="Page not found" />

      <h1>Page not found</h1>

      <Link to="/">Go home</Link>
    </main>
  );
};
