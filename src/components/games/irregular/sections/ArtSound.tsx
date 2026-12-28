import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, Copy } from 'lucide-react';
import {
  AUDIO_ZONES,
  CONCEPT_GALLERY,
  DESIGN_PRINCIPLES,
  PALETTE,
  SOUND_DESIGN,
  ZONES,
} from '../irregularData';
import { Artwork, Shape } from '../ui';
import { Lightbox } from '../Lightbox';

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export function ArtSound() {
  const [searchParams, setSearchParams] = useSearchParams();
  const plateParam = searchParams.get('plate');
  const plateIndex = CONCEPT_GALLERY.findIndex((piece) => piece.id === plateParam);
  const openPiece = plateIndex >= 0 ? CONCEPT_GALLERY[plateIndex] : null;

  const updatePlate = useCallback(
    (id: string | null) => {
      const next = new URLSearchParams(searchParams);
      if (id) next.set('plate', id);
      else next.delete('plate');
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const closePlate = useCallback(() => updatePlate(null), [updatePlate]);

  const goPrev = useCallback(() => {
    if (plateIndex < 0) return;
    const nextIndex = (plateIndex - 1 + CONCEPT_GALLERY.length) % CONCEPT_GALLERY.length;
    updatePlate(CONCEPT_GALLERY[nextIndex].id);
  }, [plateIndex, updatePlate]);

  const goNext = useCallback(() => {
    if (plateIndex < 0) return;
    const nextIndex = (plateIndex + 1) % CONCEPT_GALLERY.length;
    updatePlate(CONCEPT_GALLERY[nextIndex].id);
  }, [plateIndex, updatePlate]);

  const [copied, setCopied] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyHex = async (hex: string) => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const [openZone, setOpenZone] = useState<string | null>(AUDIO_ZONES[0]?.zone ?? null);
  const toggleZone = (zoneName: string) => {
    setOpenZone((previous) => (previous === zoneName ? null : zoneName));
  };

  return (
    <section id="art-sound" className="ir-chapter" aria-labelledby="art-sound-title">
      <div className="ir-wrap">
        <header className="ir-chapter__head">
          <h2 id="art-sound-title" className="ir-chapter__title">
            Art &amp; sound
          </h2>
          <p className="ir-chapter__deck">
            A visual system where geometry carries culture, corruption carries history, and
            absence becomes a threat. Each territory keeps its own musical identity even as
            corruption destabilizes it.
          </p>
        </header>

        <div className="ir-artsound__block">
          <h3 className="ir-subhead">Concept gallery</h3>
          <ul className="ir-gallery" aria-label="Concept art plates">
            {CONCEPT_GALLERY.map((piece) => {
              const isBoard = piece.id === 'source-board';
              return (
                <li
                  key={piece.id}
                  className={`ir-gallery__item${isBoard ? ' ir-gallery__item--wide' : ''}`}
                >
                  <button
                    type="button"
                    className="ir-gallery__btn"
                    onClick={() => updatePlate(piece.id)}
                    aria-label={`Open ${piece.title} in the lightbox`}
                  >
                    <span className="ir-gallery__frame ir-plate">
                      <Artwork
                        src={piece.image}
                        alt={
                          isBoard
                            ? 'Concept board gathering character and environment studies for Geometria.'
                            : `${piece.title} — ${piece.category.toLowerCase()}`
                        }
                        className="ir-gallery__img"
                        fallbackLabel={piece.title}
                      />
                    </span>
                    <span className="ir-gallery__cap">
                      <span className="ir-gallery__title">{piece.title}</span>
                      <span className="ir-gallery__meta">{piece.meta}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="ir-artsound__block">
          <h3 className="ir-subhead">Palette</h3>
          <ul className="ir-palette">
            {PALETTE.map((color) => {
              const isCopied = copied === color.hex;
              return (
                <li key={color.hex} className="ir-swatch">
                  <span
                    className="ir-swatch__chip"
                    style={{ background: color.hex }}
                    aria-hidden="true"
                  />
                  <span className="ir-swatch__name">{color.name}</span>
                  <span className="ir-swatch__row">
                    <code className="ir-swatch__hex">{color.hex}</code>
                    <button
                      type="button"
                      className="ir-swatch__copy"
                      onClick={() => {
                        void copyHex(color.hex);
                      }}
                      aria-label={`Copy ${color.name} hex code ${color.hex}`}
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </span>
                  <span className="ir-swatch__use">{color.use}</span>
                </li>
              );
            })}
          </ul>
          <p className="ir-sr" aria-live="polite">
            {copied ? `Copied ${copied} to clipboard.` : ''}
          </p>
        </div>

        <div className="ir-artsound__block">
          <h3 className="ir-subhead">Design principles</h3>
          <ul className="ir-principles">
            {DESIGN_PRINCIPLES.map((principle) => (
              <li key={principle.title} className="ir-principle">
                <h4>{principle.title}</h4>
                <p>{principle.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="ir-artsound__block">
          <h3 className="ir-subhead">Zone sound profiles</h3>
          <p className="ir-artsound__intro">
            Each territory has a distinct musical grammar. Corruption does not replace the original
            identity — it destabilizes it.
          </p>
          <ul className="ir-audio">
            {AUDIO_ZONES.map((audio) => {
              const slug = slugify(audio.zone);
              const isOpen = openZone === audio.zone;
              const zone = ZONES.find((item) => item.name === audio.zone);
              return (
                <li
                  key={audio.zone}
                  className={`ir-audio__item${isOpen ? ' is-open' : ''}`}
                  style={{ '--audio-color': audio.color } as CSSProperties}
                >
                  <h4 className="ir-audio__heading">
                    <button
                      type="button"
                      className="ir-audio__trigger"
                      aria-expanded={isOpen}
                      aria-controls={`audio-panel-${slug}`}
                      id={`audio-trigger-${slug}`}
                      onClick={() => toggleZone(audio.zone)}
                    >
                      <span className="ir-audio__mark" aria-hidden="true">
                        <Shape
                          kind={zone?.shape ?? 'hexagon'}
                          size={20}
                          color={audio.color}
                        />
                      </span>
                      <span className="ir-audio__name">{audio.zone}</span>
                      <span className="ir-audio__brief">{audio.instruments}</span>
                      <ChevronDown className="ir-audio__chevron" size={18} aria-hidden="true" />
                    </button>
                  </h4>
                  {isOpen ? (
                    <div
                      className="ir-audio__panel"
                      id={`audio-panel-${slug}`}
                      role="region"
                      aria-labelledby={`audio-trigger-${slug}`}
                    >
                      <dl className="ir-audio__fields">
                        <div>
                          <dt>Instrumentation</dt>
                          <dd>{audio.instruments}</dd>
                        </div>
                        <div>
                          <dt>Tempo</dt>
                          <dd>{audio.tempo}</dd>
                        </div>
                        <div>
                          <dt>Emotional register</dt>
                          <dd>{audio.mood}</dd>
                        </div>
                        <div>
                          <dt>Reference listening</dt>
                          <dd>{audio.reference}</dd>
                        </div>
                        <div className="ir-audio__corrupt">
                          <dt>Corruption treatment</dt>
                          <dd>{audio.corrupted}</dd>
                        </div>
                      </dl>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="ir-artsound__block">
          <h3 className="ir-subhead">Sound design motifs</h3>
          <ul className="ir-motifs">
            {SOUND_DESIGN.map((motif) => (
              <li key={motif.label} className="ir-motif">
                <h4>{motif.label}</h4>
                <p>{motif.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox
        piece={openPiece}
        index={plateIndex}
        total={CONCEPT_GALLERY.length}
        onClose={closePlate}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}
