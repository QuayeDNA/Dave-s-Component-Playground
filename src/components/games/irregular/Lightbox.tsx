import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ConceptPiece } from './irregularData';
import { Dialog } from './ui';

type LightboxProps = {
  piece: ConceptPiece | null;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ piece, index, total, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!piece) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [piece, onPrev, onNext]);

  return (
    <Dialog
      open={piece !== null}
      onClose={onClose}
      labelledBy="ir-lightbox-title"
      className="ir-lightbox"
    >
      {piece ? (
        <>
          <div className="ir-lightbox__bar">
            <div className="ir-lightbox__heading">
              <p className="ir-lightbox__cat">{piece.category}</p>
              <h2 id="ir-lightbox-title" className="ir-lightbox__title">
                {piece.title}
              </h2>
            </div>
            <div className="ir-lightbox__tools">
              <span className="ir-lightbox__count">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                className="ir-iconbtn"
                onClick={onClose}
                aria-label="Close gallery"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="ir-lightbox__stage">
            <button
              type="button"
              className="ir-lightbox__nav"
              onClick={onPrev}
              aria-label="Previous plate"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <figure className="ir-lightbox__figure">
              <img
                key={piece.id}
                className="ir-lightbox__img"
                src={piece.image}
                alt={`${piece.title} — ${piece.category}`}
                decoding="async"
              />
              <figcaption className="ir-lightbox__cap">{piece.meta}</figcaption>
            </figure>
            <button
              type="button"
              className="ir-lightbox__nav"
              onClick={onNext}
              aria-label="Next plate"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
          <p className="ir-lightbox__hint">Use the arrow keys to move between plates.</p>
        </>
      ) : null}
    </Dialog>
  );
}
