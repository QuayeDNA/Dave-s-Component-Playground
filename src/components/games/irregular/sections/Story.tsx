import { useSearchParams } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import {
  ACTS,
  BEAT_COLORS,
  BEAT_LABELS,
  TIMELINE_BEATS,
} from '../irregularData';

type ActKey = 'I' | 'II' | 'III';

const ACT_KEYS: ActKey[] = ['I', 'II', 'III'];

const ACT_ROMAN: Record<string, string> = {
  '01': 'Act I',
  '02': 'Act II',
  '03': 'Act III',
};

const ACT_FILTERS: { id: 'all' | ActKey; label: string; count: number }[] = [
  { id: 'all', label: 'All acts', count: TIMELINE_BEATS.length },
  ...ACT_KEYS.map((act) => ({
    id: act,
    label: `Act ${act}`,
    count: TIMELINE_BEATS.filter((beat) => beat.act === act).length,
  })),
];

const BEAT_TYPES = Object.keys(BEAT_LABELS);

export function Story() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('act');
  const actFilter: 'all' | ActKey =
    requested === 'I' || requested === 'II' || requested === 'III' ? requested : 'all';

  const setAct = (value: 'all' | ActKey) => {
    if (value === actFilter) return;
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('act');
    else next.set('act', value);
    setSearchParams(next, { replace: true });
  };

  const beats =
    actFilter === 'all'
      ? TIMELINE_BEATS
      : TIMELINE_BEATS.filter((beat) => beat.act === actFilter);

  return (
    <section id="story" className="ir-chapter" aria-labelledby="story-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="story-title" className="ir-chapter__title">
            Three acts, twelve beats
          </h2>
          <p className="ir-chapter__deck">
            From a personal loss to a choice about the future of geometric civilization. Some
            records remain incomplete or disputed.
          </p>
        </header>

        <h3 className="ir-subhead">The three acts</h3>
        <ol className="ir-acts">
          {ACTS.map((act) => (
            <li key={act.num} className="ir-act">
              <p className="ir-act__num">{ACT_ROMAN[act.num] ?? `Act ${act.num}`}</p>
              <h4 className="ir-act__name">{act.name}</h4>
              <p className="ir-act__sub">{act.subtitle}</p>
              <p className="ir-act__desc">{act.desc}</p>
              <ul className="ir-act__events">
                {act.events.map((eventLabel) => {
                  const beat = TIMELINE_BEATS.find((item) => item.label === eventLabel);
                  return (
                    <li key={eventLabel}>
                      <span
                        className="ir-dot"
                        style={{ background: beat ? BEAT_COLORS[beat.type] : undefined }}
                        aria-hidden="true"
                      />
                      <span>{eventLabel}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>

        <div className="ir-chronicle">
          <div className="ir-chronicle__bar">
            <h3 className="ir-subhead ir-subhead--tight">Chronicle of events</h3>
            <MotionConfig reducedMotion="user">
              <div className="ir-segmented" role="group" aria-label="Filter the chronicle by act">
                {ACT_FILTERS.map((filter) => {
                  const isActive = actFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      className={`ir-seg${isActive ? ' is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setAct(filter.id)}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="ir-act-indicator"
                          className="ir-seg__indicator"
                          aria-hidden="true"
                        />
                      ) : null}
                      {filter.label}
                      <span className="ir-seg__count">{filter.count}</span>
                    </button>
                  );
                })}
              </div>
            </MotionConfig>
          </div>

          <div className="ir-legend" aria-label="Beat types">
            {BEAT_TYPES.map((type) => (
              <span key={type} className="ir-legend__item">
                <span
                  className="ir-dot"
                  style={{ background: BEAT_COLORS[type] }}
                  aria-hidden="true"
                />
                {BEAT_LABELS[type]}
              </span>
            ))}
          </div>

          <p className="ir-sr" aria-live="polite">
            Showing {beats.length} {beats.length === 1 ? 'beat' : 'beats'}
            {actFilter === 'all' ? '' : ` from Act ${actFilter}`}.
          </p>

          <div className="ir-beat-track" aria-hidden="true">
            {ACT_KEYS.map((act) => (
              <span key={act} className="ir-beat-track__group">
                <span className="ir-beat-track__act">Act {act}</span>
                <span className="ir-beat-track__dots">
                  {TIMELINE_BEATS.filter((beat) => beat.act === act).map((beat) => (
                    <span
                      key={beat.id}
                      className={`ir-beat-track__dot${
                        actFilter !== 'all' && actFilter !== act ? ' is-dim' : ''
                      }`}
                      style={{ background: BEAT_COLORS[beat.type] }}
                    />
                  ))}
                </span>
              </span>
            ))}
          </div>

          <ol key={actFilter} className="ir-beats">
            {beats.map((beat) => (
              <li key={beat.id} className="ir-beat">
                <p className="ir-beat__meta">
                  <span
                    className="ir-dot"
                    style={{ background: BEAT_COLORS[beat.type] }}
                    aria-hidden="true"
                  />
                  <span className="ir-beat__type">{BEAT_LABELS[beat.type]}</span>
                  <span className="ir-beat__act">Act {beat.act}</span>
                </p>
                <h4 className="ir-beat__title">{beat.label}</h4>
                <p className="ir-beat__desc">{beat.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
