import type { CSSProperties } from 'react';
import { useSearchParams } from 'react-router-dom';
import { environments, ZONES, type Zone } from '../irregularData';
import { Artwork, Shape } from '../ui';

const DEFAULT_ZONE = 'void-core';
const CORE = { x: 43, y: 43 };

function routePath(zone: Zone): string {
  const dx = CORE.x - zone.x;
  const dy = CORE.y - zone.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend = 9;
  const cx = (zone.x + CORE.x) / 2 + (-dy / length) * bend;
  const cy = (zone.y + CORE.y) / 2 + (dx / length) * bend;
  return `M ${zone.x} ${zone.y} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${CORE.x} ${CORE.y}`;
}

export function Atlas() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('zone');
  const zone = ZONES.find((item) => item.id === requested) ?? ZONES.find((item) => item.id === DEFAULT_ZONE) ?? ZONES[0];

  const selectZone = (id: string) => {
    if (id === zone.id) return;
    const next = new URLSearchParams(searchParams);
    if (id === DEFAULT_ZONE) next.delete('zone');
    else next.set('zone', id);
    setSearchParams(next, { replace: true });
  };

  const zoneStyle = { '--zone-color': zone.color } as CSSProperties;

  return (
    <section id="atlas" className="ir-chapter" aria-labelledby="atlas-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="atlas-title" className="ir-chapter__title">
            The five territories
          </h2>
          <p className="ir-chapter__deck">
            Five known territories mapped around the Void Core. Select a zone to inspect its
            ruler, condition, and recorded form unlock.
          </p>
        </header>

        <p className="ir-sr" aria-live="polite">
          Showing {zone.name}, ruled by {zone.ruler}.
        </p>

        <div className="ir-atlas">
          <div className="ir-atlas__main">
            <div className="ir-atlas__map" role="group" aria-label="Territory map">
              <svg
                className="ir-atlas__routes"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <circle className="ir-orbit" cx={CORE.x} cy={CORE.y} r="11" vectorEffect="non-scaling-stroke" />
                <circle className="ir-orbit" cx={CORE.x} cy={CORE.y} r="22" vectorEffect="non-scaling-stroke" />
                <circle className="ir-orbit" cx={CORE.x} cy={CORE.y} r="33" vectorEffect="non-scaling-stroke" />
                {ZONES.filter((item) => item.id !== DEFAULT_ZONE).map((item) => (
                  <path
                    key={item.id}
                    d={routePath(item)}
                    className={`ir-route${item.id === zone.id ? ' is-active' : ''}`}
                    style={{ stroke: item.color }}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              {ZONES.map((item) => {
                const isSelected = item.id === zone.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ir-node${isSelected ? ' is-active' : ''}`}
                    style={
                      {
                        left: `${item.x}%`,
                        top: `${item.y}%`,
                        '--node-color': item.color,
                        '--node-size': `${item.size}px`,
                      } as CSSProperties
                    }
                    onClick={() => selectZone(item.id)}
                    aria-pressed={isSelected}
                    aria-label={`${item.name}: ${item.ruler}, ${item.status}`}
                  >
                    <Shape kind={item.shape} size={30} color={item.color} />
                    <span className="ir-node__label" aria-hidden="true">
                      {item.name}
                    </span>
                  </button>
                );
              })}

              <p className="ir-atlas__caption">
                Schematic map. Positions show relation to the Void Core, not scale.
              </p>
            </div>

            <div className="ir-atlas__picker" role="group" aria-label="Choose a territory">
              {ZONES.map((item) => {
                const isSelected = item.id === zone.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ir-zonepick${isSelected ? ' is-active' : ''}`}
                    style={{ '--pick-color': item.color } as CSSProperties}
                    onClick={() => selectZone(item.id)}
                    aria-pressed={isSelected}
                  >
                    <Shape kind={item.shape} size={18} color={item.color} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="ir-zone" style={zoneStyle} aria-labelledby={`zone-${zone.id}`}>
            <div key={zone.id} className="ir-zone__body">
              <div className="ir-plate ir-zone__plate">
                <div className="ir-zone__imgwrap">
                  <Artwork
                    src={environments[zone.id]}
                    alt={`${zone.name} environment concept art`}
                    className="ir-zone__img"
                    fallbackLabel={zone.name}
                    fallbackColor={zone.color}
                  />
                </div>
                <span className="ir-zone__badge" aria-hidden="true">
                  <Shape kind={zone.shape} size={22} color={zone.color} />
                </span>
              </div>

              <div className="ir-zone__content">
                <p className="ir-zone__meta">
                  <span className="ir-zone__status">{zone.status}</span>
                  <span className="ir-zone__act">Act {zone.act}</span>
                </p>
                <h3 id={`zone-${zone.id}`} className="ir-zone__name">
                  {zone.name}
                </h3>
                <p className="ir-zone__ruler">{zone.ruler}</p>
                <p className="ir-zone__motto">“{zone.motto}”</p>
                <p className="ir-zone__desc">{zone.description}</p>
                <dl className="ir-deflist">
                  <div>
                    <dt>Form &amp; archive unlock</dt>
                    <dd>{zone.unlock}</dd>
                  </div>
                  <div>
                    <dt>Known hostiles</dt>
                    <dd>{zone.enemies}</dd>
                  </div>
                  <div>
                    <dt>Story placement</dt>
                    <dd>Act {zone.act}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
