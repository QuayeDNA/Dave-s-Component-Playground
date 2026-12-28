import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { characters, type Character } from '../irregularData';
import { useMediaQuery } from '../useIrregular';
import { Artwork, Shape } from '../ui';

const DEFAULT_FIGURE = 'hexa';

const STAT_ORDER: [keyof Character['stats'], string][] = [
  ['combat', 'Combat'],
  ['mobility', 'Mobility'],
  ['puzzle', 'Puzzle'],
  ['empathy', 'Empathy'],
];

export function Cast() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('figure');
  const selected =
    characters.find((character) => character.id === requested) ??
    characters.find((character) => character.id === DEFAULT_FIGURE) ??
    characters[0];
  const isWide = useMediaQuery('(min-width: 900px)');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectFigure = (id: string, moveFocus = false) => {
    const next = new URLSearchParams(searchParams);
    if (id === DEFAULT_FIGURE) next.delete('figure');
    else next.set('figure', id);
    setSearchParams(next, { replace: true });
    if (moveFocus) {
      window.requestAnimationFrame(() => tabRefs.current[id]?.focus());
    }
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % characters.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + characters.length) % characters.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = characters.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    selectFigure(characters[nextIndex].id, true);
  };

  const charStyle = { '--char-color': selected.color } as CSSProperties;

  return (
    <section id="cast" className="ir-chapter" aria-labelledby="cast-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="cast-title" className="ir-chapter__title">
            The cast
          </h2>
          <p className="ir-chapter__deck">
            Known figures shaping the conflict. Select a figure to review recorded traits,
            abilities, narrative arc, and aptitude profile.
          </p>
        </header>

        <div className="ir-cast">
          <div
            className="ir-cast__rail"
            role="tablist"
            aria-label="Characters"
            aria-orientation={isWide ? 'vertical' : 'horizontal'}
          >
            {characters.map((character, index) => {
              const isSelected = character.id === selected.id;
              return (
                <button
                  key={character.id}
                  ref={(element) => {
                    tabRefs.current[character.id] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`figure-tab-${character.id}`}
                  aria-selected={isSelected}
                  aria-controls="figure-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`ir-cast__tab${isSelected ? ' is-active' : ''}`}
                  style={{ '--char-color': character.color } as CSSProperties}
                  onClick={() => selectFigure(character.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="ir-cast__thumb" aria-hidden="true">
                    <Artwork
                      src={character.image}
                      alt=""
                      className="ir-cast__thumbimg"
                      fallbackLabel=""
                      fallbackColor={character.color}
                    />
                  </span>
                  <span className="ir-cast__tabtext">
                    <span className="ir-cast__tabname">{character.name}</span>
                    <span className="ir-cast__tabrole">{character.role.split(' · ')[0]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="ir-cast__panel"
            role="tabpanel"
            id="figure-panel"
            aria-labelledby={`figure-tab-${selected.id}`}
            tabIndex={0}
          >
            <div key={selected.id} className="ir-cast__detail" style={charStyle}>
              <div className="ir-plate ir-cast__plate">
                <div className="ir-cast__imgwrap">
                  <Artwork
                    src={selected.image}
                    alt={`${selected.name} — ${selected.role}`}
                    className="ir-cast__img"
                    fallbackLabel={selected.name}
                    fallbackColor={selected.color}
                  />
                </div>
                <span className="ir-cast__badge" aria-hidden="true">
                  <Shape kind={selected.shape} size={22} color={selected.color} />
                </span>
              </div>

              <div className="ir-cast__info">
                <p className="ir-cast__role">
                  <span>{selected.role}</span>
                  <span className="ir-cast__type">{selected.type}</span>
                </p>
                <h3 className="ir-cast__name">{selected.name}</h3>
                <p className="ir-cast__motto">“{selected.motto}”</p>
                <p className="ir-cast__desc">{selected.description}</p>

                <ul className="ir-chips" aria-label="Traits">
                  {selected.traits.map((trait) => (
                    <li key={trait} className="ir-chip">
                      {trait}
                    </li>
                  ))}
                </ul>

                <dl className="ir-deflist ir-deflist--two">
                  <div>
                    <dt>Power class</dt>
                    <dd>{selected.powerType}</dd>
                  </div>
                  <div>
                    <dt>Narrative arc</dt>
                    <dd>{selected.arc}</dd>
                  </div>
                </dl>

                <div className="ir-statsbars" role="group" aria-label={`Aptitude profile for ${selected.name}`}>
                  {STAT_ORDER.map(([key, label]) => {
                    const value = selected.stats[key];
                    return (
                      <div key={key} className="ir-statsbar">
                        <div className="ir-statsbar__head">
                          <span className="ir-statsbar__label">{label}</span>
                          <span className="ir-statsbar__val">{value}</span>
                        </div>
                        <div
                          className="ir-statsbar__track"
                          role="progressbar"
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={value}
                          aria-label={`${label}: ${value} out of 100`}
                        >
                          <div className="ir-statsbar__fill" style={{ width: `${value}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
