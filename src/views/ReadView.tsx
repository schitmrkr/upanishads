import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ThemeSwitch from '../components/ThemeSwitch';
import { useUpanishad } from '../viewmodels/useUpanishads';
import './ReadView.css';

type Language = 'english' | 'nepali';

function toDevanagariDigits(value: string): string {
  return value.replace(/\d/g, digit => String.fromCharCode(0x0966 + Number(digit)));
}

export default function ReadView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { upanishad, verses } = useUpanishad(id || '');
  const [language, setLanguage] = useState<Language>('english');
  const scrollRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const slug = window.location.pathname.split('/').pop();
    const stages = Array.from(container.children) as HTMLElement[];
    const target = stages.findIndex(stage => stage.dataset.verseId === slug);
    const start = target >= 0 ? target : 0;
    setActiveIndex(start);
    container.scrollTo({ top: stages[start]?.offsetTop ?? 0, behavior: 'auto' });
  }, [id, verses.length]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const onScroll = () => {
      const center = container.scrollTop + container.clientHeight / 2;
      let closest = 0;
      let minDistance = Infinity;
      Array.from(container.children).forEach((child, index) => {
        const node = child as HTMLElement;
        const distance = Math.abs(node.offsetTop + node.clientHeight / 2 - center);
        if (distance < minDistance) {
          minDistance = distance;
          closest = index;
        }
      });
      setActiveIndex(closest);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [verses.length]);

  useEffect(() => {
    if (!id || !verses[activeIndex]) return;
    const path = `/read/${id}/${verses[activeIndex].verse.id}`;
    if (window.location.pathname !== path) {
      navigate(path, { replace: true });
    }
  }, [activeIndex, id, navigate, verses]);

  const goTo = (target: number) => {
    const container = scrollRef.current;
    if (!container || target < 0 || target >= verses.length) return;
    const stage = container.children[target] as HTMLElement | undefined;
    container.scrollTo({ top: stage?.offsetTop ?? 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        goTo(activeIndex + 1);
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        goTo(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!upanishad) {
    return (
      <main className="reader-not-found">
        <p className="eyebrow">Text not found</p>
        <h1>This Upanishad is not in the library.</h1>
        <Link to="/library" className="header-link">Return to library</Link>
      </main>
    );
  }

  if (verses.length === 0) {
    return (
      <main className="reader-not-found">
        <p className="eyebrow">{upanishad.sanskritName} · Coming soon</p>
        <h1>{upanishad.name} is not available yet.</h1>
        <Link to="/library" className="header-link">Return to library</Link>
      </main>
    );
  }

  const active = verses[activeIndex];
  const progress = ((activeIndex + 1) / verses.length) * 100;

  return (
    <div className="reader-shell">
      <div className="reader-topbar">
        <div className="reader-topbar-inner">
          <div className="reader-topbar-start">
            <Link to="/library" className="header-link reader-back">
              <span aria-hidden="true">←</span>
              Library
            </Link>
            <span className="reader-topbar-title">
              {upanishad.name} <span className="reader-topbar-sanskrit">{upanishad.sanskritName}</span>
            </span>
          </div>
          <div className="reader-topbar-actions">
            <span className="reader-topbar-meta">
              {active.section.id} · {activeIndex + 1} / {verses.length}
            </span>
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
            <ThemeSwitch />
          </div>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <main className="reader-scroll" ref={scrollRef}>
        {verses.map((item, page) => {
          const { verse, section } = item;
          return (
            <article className="verse-stage" key={verse.id} data-verse-id={verse.id}>
              <span className="verse-watermark" aria-hidden="true">{page + 1}</span>
              <div className="verse-stage-inner">
                <div className="verse-kicker">
                  <span className="kicker-rule" aria-hidden="true" />
                  <p className="eyebrow">{section.name} · Verse {toDevanagariDigits(verse.id)}</p>
                  <span className="kicker-rule" aria-hidden="true" />
                </div>

                <blockquote className={language === 'nepali' ? 'verse-quote nepali' : 'verse-quote'} lang={language === 'english' ? 'en' : 'ne'}>
                  <span aria-hidden="true">“</span>{verse.translations[language]}<span aria-hidden="true">”</span>
                </blockquote>

                <div className="verse-divider" aria-hidden="true" />

                <p className="verse-sanskrit" lang="sa">{verse.sanskrit}</p>
                <p className="verse-transliteration">{verse.transliteration}</p>
                <p className="verse-end-mark" aria-hidden="true">॥ {toDevanagariDigits(verse.id)} ॥</p>

                <p className="verse-counter">Verse {page + 1} of {verses.length}</p>

              </div>
            </article>
          );
        })}
      </main>
    </div>
  );
}
