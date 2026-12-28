import type { CSSProperties } from 'react';
import { CORE_DESIGN_LOGIC, MECHANICS } from '../irregularData';
import { Shape, type ShapeKind } from '../ui';

const FORM_VISUALS: { shape: ShapeKind; color: string }[] = [
  { shape: 'circle', color: '#a8d8f0' },
  { shape: 'triangle', color: '#f0b8a8' },
  { shape: 'square', color: '#b8c8a8' },
  { shape: 'hexagon', color: '#c8b8f0' },
  { shape: 'irregular', color: '#f0a8c8' },
  { shape: 'hexagon', color: '#7eb8e8' },
];

export function Mechanics() {
  return (
    <section id="mechanics" className="ir-chapter" aria-labelledby="mechanics-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="mechanics-title" className="ir-chapter__title">
            The grammar of form
          </h2>
          <p className="ir-chapter__deck">
            The world is a language of geometry. Each form changes how Hexa moves, fights, and
            interacts with the environment.
          </p>
        </header>

        <ul className="ir-mechanics">
          {MECHANICS.map(([, title, subtitle, desc], index) => {
            const visual = FORM_VISUALS[index] ?? FORM_VISUALS[0];
            return (
              <li
                key={title}
                className="ir-mechanic"
                style={{ '--form-color': visual.color } as CSSProperties}
              >
                <span className="ir-mechanic__icon" aria-hidden="true">
                  <Shape kind={visual.shape} size={34} color={visual.color} />
                </span>
                <h3 className="ir-mechanic__title">{title}</h3>
                <p className="ir-mechanic__sub">{subtitle}</p>
                <p className="ir-mechanic__desc">{desc}</p>
              </li>
            );
          })}
        </ul>

        <div className="ir-callout ir-callout--blue">
          <h3 className="ir-callout__title">Core design logic</h3>
          <p className="ir-callout__text">{CORE_DESIGN_LOGIC}</p>
        </div>
      </div>
    </section>
  );
}
