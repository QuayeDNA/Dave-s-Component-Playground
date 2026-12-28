import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { Lock, Search, X } from 'lucide-react';
import { LORE_ENTRIES, type LoreEntry } from '../irregularData';
import { useMediaQuery } from '../useIrregular';
import { Dialog } from '../ui';

type StatusFilter = 'all' | 'open' | 'sealed';

const DEFAULT_RECORD = 'geo-history';

const CATEGORIES = ['All', ...Array.from(new Set(LORE_ENTRIES.map((entry) => entry.category)))];

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All access' },
  { id: 'open', label: 'Available' },
  { id: 'sealed', label: 'Sealed' },
];

function statusCount(id: StatusFilter): number {
  if (id === 'all') return LORE_ENTRIES.length;
  return LORE_ENTRIES.filter((entry) => entry.locked === (id === 'sealed')).length;
}

function categoryCount(category: string): number {
  if (category === 'All') return LORE_ENTRIES.length;
  return LORE_ENTRIES.filter((entry) => entry.category === category).length;
}

type LoreReaderProps = {
  entry: LoreEntry;
  isRevealed: boolean;
  onReveal: () => void;
  onClose?: () => void;
};

function LoreReader({ entry, isRevealed, onReveal, onClose }: LoreReaderProps) {
  const showContent = !entry.locked || isRevealed;

  return (
    <article className="ir-reader">
      <div className="ir-reader__top">
        <p className="ir-reader__meta">
          <span className="ir-reader__cat">{entry.category}</span>
          <span className={`ir-reader__status${entry.locked ? ' is-locked' : ''}`}>
            {entry.locked ? <Lock size={13} aria-hidden="true" /> : null}
            {entry.locked ? 'Sealed record' : 'Available record'}
          </span>
        </p>
        {onClose ? (
          <button
            type="button"
            className="ir-iconbtn"
            onClick={onClose}
            aria-label="Close record"
          >
            <X size={20} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <h2 className="ir-reader__title" id="lore-reader-title">
        {entry.title}
      </h2>

      {showContent ? (
        <>
          <p className="ir-reader__body">{entry.content}</p>
          {entry.locked ? (
            <p className="ir-reader__note">
              You chose to reveal a sealed record. In the game, this would surface later in the
              story.
            </p>
          ) : null}
        </>
      ) : (
        <div className="ir-sealed">
          <span className="ir-sealed__icon" aria-hidden="true">
            <Lock size={28} strokeWidth={1.5} />
          </span>
          <p className="ir-sealed__title">This record is sealed.</p>
          {entry.unlockNote ? <p className="ir-sealed__note">{entry.unlockNote}</p> : null}
          <p className="ir-sealed__spoiler">
            Revealing it shows story details ahead of time.
          </p>
          <button type="button" className="ir-btn ir-btn--ghost" onClick={onReveal}>
            Reveal record
          </button>
        </div>
      )}
    </article>
  );
}

export function Lore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('record');
  const selected =
    LORE_ENTRIES.find((entry) => entry.id === requested) ?? LORE_ENTRIES[0];

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const [readerOpen, setReaderOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 960px)');

  useEffect(() => {
    if (isDesktop) setReaderOpen(false);
  }, [isDesktop]);

  const normalized = query.trim().toLowerCase();

  const visible = LORE_ENTRIES.filter((entry) => {
    if (category !== 'All' && entry.category !== category) return false;
    if (status === 'open' && entry.locked) return false;
    if (status === 'sealed' && !entry.locked) return false;
    if (normalized) {
      const content = !entry.locked || revealed.has(entry.id) ? entry.content : '';
      const haystack = `${entry.title} ${entry.category} ${entry.unlockNote ?? ''} ${content}`.toLowerCase();
      if (!haystack.includes(normalized)) return false;
    }
    return true;
  });

  const setRecord = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id === DEFAULT_RECORD) next.delete('record');
    else next.set('record', id);
    setSearchParams(next, { replace: true });
  };

  const handleRecordClick = (id: string) => {
    setRecord(id);
    if (!isDesktop) setReaderOpen(true);
  };

  const reveal = (id: string) => {
    setRevealed((previous) => {
      const next = new Set(previous);
      next.add(id);
      return next;
    });
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setStatus('all');
  };

  const hasFilters = normalized !== '' || category !== 'All' || status !== 'all';

  const readerProps = {
    entry: selected,
    isRevealed: revealed.has(selected.id),
    onReveal: () => reveal(selected.id),
  };

  return (
    <section id="lore" className="ir-chapter" aria-labelledby="lore-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="lore-title" className="ir-chapter__title">
            Records &amp; lore
          </h2>
          <p className="ir-chapter__deck">
            Fragments of Geometria&rsquo;s history, recovered records, and sealed knowledge.
            Locked entries represent information not yet discovered in the story.
          </p>
        </header>

        <div className="ir-lore">
          <div className="ir-lore__browse">
            <div className="ir-lore__search">
              <label htmlFor="lore-search" className="ir-lore__label">
                Search records
              </label>
              <div className="ir-search">
                <Search className="ir-search__icon" size={18} aria-hidden="true" />
                <input
                  id="lore-search"
                  className="ir-search__input"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Title, category, or text"
                  autoComplete="off"
                />
                {query ? (
                  <button
                    type="button"
                    className="ir-search__clear"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <MotionConfig reducedMotion="user">
              <div className="ir-lore__filters">
                <div className="ir-filtergroup" role="group" aria-label="Filter by category">
                  {CATEGORIES.map((item) => {
                    const isActive = category === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        className={`ir-chipbtn${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setCategory(item)}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="ir-cat-indicator"
                            className="ir-chipbtn__indicator"
                            aria-hidden="true"
                          />
                        ) : null}
                        {item === 'All' ? 'All categories' : item}
                        <span className="ir-chipbtn__count">{categoryCount(item)}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="ir-filtergroup" role="group" aria-label="Filter by access">
                  {STATUS_FILTERS.map((item) => {
                    const isActive = status === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`ir-chipbtn${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setStatus(item.id)}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="ir-status-indicator"
                            className="ir-chipbtn__indicator"
                            aria-hidden="true"
                          />
                        ) : null}
                        {item.label}
                        <span className="ir-chipbtn__count">{statusCount(item.id)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </MotionConfig>

            <div className="ir-lore__countrow">
              <p className="ir-lore__count" aria-live="polite">
                Showing {visible.length} of {LORE_ENTRIES.length} records
              </p>
              {hasFilters ? (
                <button type="button" className="ir-linkbtn" onClick={resetFilters}>
                  Clear filters
                </button>
              ) : null}
            </div>

            {visible.length === 0 ? (
              <div className="ir-lore__empty">
                <Search size={26} strokeWidth={1.5} aria-hidden="true" />
                <p className="ir-lore__empty-title">No records found</p>
                <p className="ir-lore__empty-text">
                  Try a different phrase, or clear the category and access filters.
                </p>
                <button type="button" className="ir-btn ir-btn--ghost" onClick={resetFilters}>
                  Clear search and filters
                </button>
              </div>
            ) : (
              <ul className="ir-records">
                {visible.map((entry) => {
                  const isSelected = entry.id === selected.id;
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        className={`ir-record${isSelected ? ' is-active' : ''}`}
                        onClick={() => handleRecordClick(entry.id)}
                        aria-current={isSelected ? 'true' : undefined}
                      >
                        <span className="ir-record__top">
                          <span className="ir-record__cat">{entry.category}</span>
                          <span
                            className={`ir-record__status${entry.locked ? ' is-locked' : ''}`}
                          >
                            {entry.locked ? <Lock size={12} aria-hidden="true" /> : null}
                            {entry.locked ? 'Sealed' : 'Available'}
                          </span>
                        </span>
                        <span className="ir-record__title">{entry.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {isDesktop ? (
            <aside className="ir-lore__reader" aria-label="Selected record">
              <LoreReader key={selected.id} {...readerProps} />
            </aside>
          ) : null}
        </div>
      </div>

      <Dialog
        open={!isDesktop && readerOpen}
        onClose={() => setReaderOpen(false)}
        labelledBy="lore-reader-title"
        className="ir-loresheet"
      >
        <LoreReader key={selected.id} {...readerProps} onClose={() => setReaderOpen(false)} />

      </Dialog>
    </section>
  );
}
