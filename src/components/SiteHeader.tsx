import { Link } from 'react-router-dom';
import ThemeSwitch from './ThemeSwitch';

interface SiteHeaderProps {
  backLabel?: string;
  backTo?: string;
}

export default function SiteHeader({ backLabel, backTo = '/' }: SiteHeaderProps) {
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
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
