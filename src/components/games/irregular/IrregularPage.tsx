import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Menu, X } from 'lucide-react';
import { CHAPTERS, CHAPTER_IDS, STORY_META } from './irregularData';
import { Dialog, HexCoin } from './ui';
import { prefersReducedMotion, useRevealOnScroll, useScrollSpy } from './useIrregular';
import { Overview } from './sections/Overview';
import { Premise } from './sections/Premise';
import { Atlas } from './sections/Atlas';
import { Cast } from './sections/Cast';
import { Story } from './sections/Story';
import { Mechanics } from './sections/Mechanics';
import { ArtSound } from './sections/ArtSound';
import { Lore } from './sections/Lore';
import './irregularFolio.css';

function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

export default function IrregularPage() {
  const [contentsOpen, setContentsOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const { active, progress, scrolled } = useScrollSpy(CHAPTER_IDS);
  useRevealOnScroll();

  const navigateTo = useCallback((id: string, event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    setContentsOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    window.history.pushState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#${id}`,
    );
  }, []);

  useEffect(() => {
    const jumpToHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (!id || id === 'ir-main') return;
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const initial = window.setTimeout(jumpToHash, 60);
    window.addEventListener('hashchange', jumpToHash);
    window.addEventListener('popstate', jumpToHash);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener('hashchange', jumpToHash);
      window.removeEventListener('popstate', jumpToHash);
    };
  }, []);

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const main = mainRef.current;
    if (!main) return;
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };

  return (
    <div className="ir">
      <a className="ir-skip" href="#ir-main" onClick={skipToContent}>
        Skip to content
      </a>

      <header className={`ir-header${scrolled ? ' is-scrolled' : ''}`}>
        <a
          className="ir-brand"
          href="#overview"
          onClick={(event) => navigateTo('overview', event)}
          aria-label="Irregular game bible — back to the top"
        >
          <span className="ir-brand__mark" aria-hidden="true">
            <HexCoin size={30} />
          </span>
          <span className="ir-brand__text">
            <span className="ir-brand__name">IRREGULAR</span>
            <span className="ir-brand__sub">Game Bible</span>
          </span>
        </a>

        <nav className="ir-nav" aria-label="Chapters">
          {CHAPTERS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`ir-nav__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => navigateTo(id, event)}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="ir-header__actions">
          <Link className="ir-gameslink" to="/games">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All games</span>
          </Link>
          <button
            type="button"
            className="ir-contentsbtn"
            onClick={() => setContentsOpen(true)}
            aria-haspopup="dialog"
          >
            <Menu size={18} aria-hidden="true" />
            <span>Contents</span>
          </button>
        </div>

        <div className="ir-progress" aria-hidden="true">
          <div className="ir-progress__bar" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <main ref={mainRef} id="ir-main" className="ir-main" tabIndex={-1}>
        <Overview onNavigate={navigateTo} />
        <Premise />
        <Atlas />
        <Cast />
        <Story />
        <Mechanics />
        <ArtSound />
        <Lore />
      </main>

      <footer className="ir-footer">
        <div className="ir-footer__inner">
          <div className="ir-footer__brand">
            <HexCoin size={24} />
            <span className="ir-footer__name">IRREGULAR</span>
            <span className="ir-footer__sub">Game Bible</span>
          </div>
          <p className="ir-footer__tagline">{STORY_META.tagline}</p>
          <div className="ir-footer__links">
            <Link to="/games" className="ir-footer__link">
              All games
            </Link>
            <a
              href="#overview"
              className="ir-footer__link"
              onClick={(event) => navigateTo('overview', event)}
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <Dialog
        open={contentsOpen}
        onClose={() => setContentsOpen(false)}
        labelledBy="ir-sheet-title"
        className="ir-sheet"
      >
        <div className="ir-sheet__head">
          <h2 id="ir-sheet-title" className="ir-sheet__title">
            Contents
          </h2>
          <button
            type="button"
            className="ir-iconbtn"
            onClick={() => setContentsOpen(false)}
            aria-label="Close contents"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="ir-sheet__nav" aria-label="Chapters">
          {CHAPTERS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`ir-sheet__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => navigateTo(id, event)}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <Link className="ir-sheet__back" to="/games" onClick={() => setContentsOpen(false)}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>All games</span>
        </Link>
      </Dialog>
    </div>
  );
}
