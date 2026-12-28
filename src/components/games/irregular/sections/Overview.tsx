import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FOLIO_CONTENTS,
  OVERVIEW_STATS,
  STORY_META,
} from '../irregularData';
import { Artwork } from '../ui';

type OverviewProps = {
  onNavigate: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
};

export function Overview({ onNavigate }: OverviewProps) {
  return (
    <section id="overview" className="ir-chapter ir-overview" aria-labelledby="overview-title">
      <div className="ir-hero">
        <div className="ir-hero__content">
          <h1 id="overview-title" className="ir-hero__title">
            {STORY_META.name}
          </h1>
          <p className="ir-hero__tagline">{STORY_META.tagline}</p>
          <p className="ir-hero__hook">{STORY_META.hook}</p>
          <p className="ir-hero__genre">{STORY_META.genre}</p>
          <div className="ir-hero__actions">
            <a
              className="ir-btn ir-btn--primary"
              href="#premise"
              onClick={(event) => onNavigate('premise', event)}
            >
              Start with the premise
            </a>
            <a
              className="ir-btn ir-btn--ghost"
              href="#atlas"
              onClick={(event) => onNavigate('atlas', event)}
            >
              Explore the atlas
            </a>
          </div>
        </div>
        <div className="ir-hero__media">
          <Artwork
            src="/assets/irregular/hero-geometria.png"
            alt="Hexa sits on a cliff at the edge of Geometria, looking toward a glowing projection of their family."
            className="ir-hero__img"
            lazy={false}
          />
        </div>
      </div>

      <div className="ir-wrap">
        <div className="ir-overview__glance">
          <h2 className="ir-subhead">At a glance</h2>
          <ul className="ir-stats">
            {OVERVIEW_STATS.map(([value, label, note]) => (
              <li key={label} className="ir-stats__item">
                <span className="ir-stats__value">{value}</span>
                <span className="ir-stats__label">{label}</span>
                <span className="ir-stats__note">{note}</span>
              </li>
            ))}
          </ul>
          <dl className="ir-facts">
            {STORY_META.facts.map((fact) => (
              <div key={fact.label} className="ir-facts__item">
                <dt className="ir-facts__label">{fact.label}</dt>
                <dd className="ir-facts__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="ir-overview__contents">
          <h2 className="ir-subhead">Inside this bible</h2>
          <ul className="ir-toc">
            {FOLIO_CONTENTS.map((item) => (
              <li key={item.id}>
                <a
                  className="ir-toc__link"
                  href={`#${item.id}`}
                  onClick={(event) => onNavigate(item.id, event)}
                >
                  <span className="ir-toc__text">
                    <span className="ir-toc__label">{item.label}</span>
                    <span className="ir-toc__blurb">{item.blurb}</span>
                  </span>
                  <ArrowRight className="ir-toc__arrow" size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
