import { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeSwitch from '../components/ThemeSwitch';
import { useUpanishadList } from '../viewmodels/useUpanishads';
import './LibraryView.css';

export default function LibraryView() {
  const list = useUpanishadList();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();

  const filtered = list.filter(u =>
    u.name.toLowerCase().includes(query) ||
    u.sanskritName.includes(q.trim()) ||
    u.category.toLowerCase().includes(query) ||
    u.sections.some(section =>
      section.verses.some(verse =>
        verse.sanskrit.includes(q.trim()) ||
        verse.translations.english.toLowerCase().includes(query)
      )
    )
  );

  return (
    <>
      <Link to="/" className="header-link library-back">
        <span aria-hidden="true">←</span>
      </Link>
      <div className="theme-corner">
        <ThemeSwitch />
      </div>
      <main className="page-shell library-page">
        <header className="library-heading">
          <p className="eyebrow">The Library · उपनिषद्</p>
          <div className="ornament library-ornament" aria-hidden="true">
            <span className="ornament-mark">◆</span>
          </div>
        </header>

        <div className="library-bar">
          <label className="search-field">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Search by name, Sanskrit, or verse..."
              value={q}
              onChange={e => setQ(e.target.value)}
              aria-label="Search Upanishads"
            />
          </label>
          <p className="library-count">
            {filtered.length} of {list.length} texts
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="card-grid">
            {filtered.map((u, index) => {
              const verseCount = u.sections.reduce((sum, s) => sum + s.verses.length, 0);
              return (
                <Link
                  to={`/read/${u.id}`}
                  className="text-card"
                  key={u.id}
                  style={{ animationDelay: `${60 + Math.min(index, 8) * 35}ms` }}
                >
                  <div className="card-top">
                    <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="card-sanskrit">{u.sanskritName}</span>
                  </div>
                  <h2 className="card-name">{u.name}</h2>
                  <span className="card-category">{u.category}</span>
                  <div className="card-rule" aria-hidden="true" />
                  <div className="card-footer">
                    <span className="card-meta">
                      {u.sections.length} {u.sections.length === 1 ? 'section' : 'sections'} ·{' '}
                      {verseCount} {verseCount === 1 ? 'verse' : 'verses'}
                    </span>
                    <span className="card-action">Read →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-om" aria-hidden="true">ॐ</span>
            <p>No texts found for “{q}”.</p>
            <button type="button" className="empty-reset" onClick={() => setQ('')}>
              Clear search
            </button>
          </div>
        )}

        <footer className="library-footer">
          <div className="ornament" aria-hidden="true">
            <span className="ornament-mark">◆</span>
          </div>
        </footer>
      </main>
    </>
  );
}
