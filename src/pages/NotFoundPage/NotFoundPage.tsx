import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.scss';

const DEFAULT_TITLE = 'NeoBank - Platinum digital credit card';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page not found - NeoBank';
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  return (
    <main className="not-found">
      <div className="not-found__card">
        <Link className="not-found__logo" to="/" aria-label="NeoBank — home">
          NeoBank
        </Link>

        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="not-found__title">Page not found</h1>
        <p className="not-found__text">
          The page you are looking for does not exist or has been moved. Check the address or go
          back to the main page.
        </p>

        <Link className="button button--primary not-found__button" to="/">
          Go to home page
        </Link>
      </div>
    </main>
  );
}
