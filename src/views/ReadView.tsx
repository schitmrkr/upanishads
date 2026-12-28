import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import { useUpanishad } from '../viewmodels/useUpanishads';
import './ReadView.css';

type Language = 'english' | 'nepali';

export default function ReadView() {
  const { id, verseId } = useParams();
  const navigate = useNavigate();
  const { upanishad, verses } = useUpanishad(id || '');
  const [language, setLanguage] = useState<Language>('english');

  const found = verses.findIndex(entry => entry.verse.id === verseId);
  const index = found >= 0 ? found : 0;
  const entry = verses[index];

  const goTo = (target: number) => {
    if (!id || target < 0 || target >= verses.length) return;
    navigate(`/read/${id}/${verses[target].verse.id}`);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, verseId]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft') goTo(index - 1);
      if (event.key === 'ArrowRight') goTo(index + 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!upanishad || !entry) {
    return (
      <>
        <SiteHeader backLabel="Library" backTo="/library" />
        <main className="page-shell reader-not-found">
          <span className="eyebrow">Text not found</span>
          <h1>This Upanishad is not in the library.</h1>
          <Link to="/" className="header-link">Return to library</Link>
        </main>
      </>
    );
  }

  const { verse, section } = entry;
  const progress = ((index + 1) / verses.length) * 100;

  return (
    <>
      <SiteHeader backLabel="Library" />
      <main className="page-shell reader">
        <header className="reader-heading">
          <p className="eyebrow">{upanishad.category}</p>
          <h1>{upanishad.name}</h1>
          <p className="reader-sanskrit-name">{upanishad.sanskritName}</p>
          <div className="ornament reader-ornament" aria-hidden="true">
            <span className="ornament-mark">◆</span>
          </div>
        </header>

        <article className="verse-card" key={verse.id}>
          <div className="verse-meta">
            <div className="verse-location">
              <span className="section-id">{section.id}</span>
              <span className="section-name">{section.name}</span>
            </div>
            <span className="verse-counter">
              Verse {index + 1} of {verses.length}
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="verse-body">
            <p className="verse-sanskrit" lang="sa">{verse.sanskrit}</p>
            <p className="verse-transliteration">{verse.transliteration}</p>

            <div className="ornament verse-ornament" aria-hidden="true">
              <span className="ornament-mark">◆</span>
            </div>

            <div className="translation-header">
              <span className="eyebrow">Translation</span>
              <div className="language-tabs" role="tablist" aria-label="Translation language">
                <button
                  type="button"
                  role="tab"
                  aria-selected={language === 'english'}
                  className={language === 'english' ? 'lang-tab active' : 'lang-tab'}
                  onClick={() => setLanguage('english')}
                >
                  English
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={language === 'nepali'}
                  className={language === 'nepali' ? 'lang-tab active' : 'lang-tab'}
                  onClick={() => setLanguage('nepali')}
                >
                  नेपाली
                </button>
              </div>
            </div>

            <p className="verse-translation" lang={language === 'english' ? 'en' : 'ne'}>
              {verse.translations[language]}
            </p>

            <div className="commentary">
              <p className="eyebrow">Commentary · {verse.commentary.author}</p>
              <p className="commentary-text">{verse.commentary.text}</p>
            </div>
          </div>

          <nav className="verse-nav" aria-label="Verse navigation">
            <button
              type="button"
              className="nav-button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
            >
              <span aria-hidden="true">←</span> Previous
            </button>
            <span className="nav-verse-id">{verse.id}</span>
            <button
              type="button"
              className="nav-button"
              onClick={() => goTo(index + 1)}
              disabled={index === verses.length - 1}
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </nav>
        </article>

        <details className="verse-index">
          <summary>Browse all {verses.length} verses</summary>
          <div className="index-sections">
            {upanishad.sections.map(sectionItem => (
              <div className="index-section" key={sectionItem.id}>
                <p className="index-section-title">
                  <span>{sectionItem.id}</span> {sectionItem.name}
                </p>
                <div className="index-verses">
                  {sectionItem.verses.map(item => (
                    <Link
                      to={`/read/${upanishad.id}/${item.id}`}
                      className={item.id === verse.id ? 'index-verse active' : 'index-verse'}
                      key={item.id}
                    >
                      {item.id}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>
      </main>
    </>
  );
}
