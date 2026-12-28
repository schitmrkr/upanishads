import { Link } from 'react-router-dom';
import { useTheme } from '../viewmodels/useTheme';

interface SiteHeaderProps {
  backLabel?: string;
  backTo?: string;
}

export default function SiteHeader({ backLabel, backTo = '/' }: SiteHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand">
          <span className="brand-seal" aria-hidden="true">ॐ</span>
          <span className="brand-words">
            <span className="brand-name">Upanishads</span>
            <span className="brand-sanskrit">उपनिषद्</span>
          </span>
        </Link>
        <div className="header-actions">
          {backLabel ? (
            <Link to={backTo} className="header-link">
              <span aria-hidden="true">←</span>
              {backLabel}
            </Link>
          ) : (
            <span className="header-tag">Ancient wisdom · सनातन ज्ञान</span>
          )}
          <button
            type="button"
            className="theme-switch"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M19.07 4.93l-1.77 1.77M6.7 17.3l-1.77 1.77"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
