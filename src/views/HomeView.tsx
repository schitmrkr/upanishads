import { Link } from 'react-router-dom';
import ThemeSwitch from '../components/ThemeSwitch';
import './HomeView.css';

export default function HomeView() {
  return (
    <>
      <div className="theme-corner">
        <ThemeSwitch />
      </div>
      <main className="page-shell home">
        <section className="hero">
          <p className="eyebrow">दश प्रधान उपनिषद् · Ten Principal Upanishads</p>
          <div className="hero-emblem" aria-hidden="true">
            <span className="hero-emblem-inner">ॐ</span>
          </div>
          <h1 className="hero-title">The Upanishads</h1>
          <div className="ornament hero-ornament" aria-hidden="true">
            <span className="ornament-mark">◆</span>
          </div>
          <p className="hero-subtitle">
            Timeless dialogues on the nature of the Self, preserved in Sanskrit and
            presented one verse at a time.
          </p>
          <Link to="/library" className="hero-cta">
            Browse Upanishads <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    </>
  );
}
