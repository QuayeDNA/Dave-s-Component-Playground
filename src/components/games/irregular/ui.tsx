import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

export type ShapeKind = 'circle' | 'triangle' | 'square' | 'hexagon' | 'irregular';

type HexCoinProps = {
  size?: number;
  className?: string;
};

export function HexCoin({ size = 32, className }: HexCoinProps) {
  const gradientId = `ir-coin-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const classes = `ir-coin${className ? ` ${className}` : ''}`;

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8d8f0" />
          <stop offset="0.55" stopColor="#7eb8e8" />
          <stop offset="1" stopColor="#c8b8f0" />
        </linearGradient>
      </defs>
      <polygon points="50 6 88 27 88 73 50 94 12 73 12 27" fill={`url(#${gradientId})`} />
      <polygon
        points="50 18 78 33 78 67 50 82 22 67 22 33"
        fill="none"
        stroke="rgba(7, 16, 26, 0.38)"
        strokeWidth="2"
      />
    </svg>
  );
}

type ShapeProps = {
  kind: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
};

export function Shape({
  kind,
  size = 24,
  color = 'currentColor',
  strokeWidth = 1.5,
  className,
}: ShapeProps) {
  const classes = `ir-shape${className ? ` ${className}` : ''}`;
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
    'aria-hidden': true,
    className: classes,
  };

  if (kind === 'circle') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
  if (kind === 'triangle') {
    return (
      <svg {...common}>
        <path d="M12 3.2 21 20.2H3Z" />
      </svg>
    );
  }
  if (kind === 'square') {
    return (
      <svg {...common}>
        <rect x="3.7" y="3.7" width="16.6" height="16.6" />
      </svg>
    );
  }
  if (kind === 'hexagon') {
    return (
      <svg {...common}>
        <path d="M12 2.6 20.1 7.3v9.4L12 21.4 3.9 16.7V7.3Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12.4 2.5 16.6 6.1l4.8 1.9-2.7 4.6 1.7 5.5-5.5-.6-3 3.7-3-3.9-5.5.6 1.8-5.3-2.7-4.3 5.2-1.3Z" />
    </svg>
  );
}

type ArtworkProps = {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  fallbackLabel?: string;
  fallbackColor?: string;
};

export function Artwork({
  src,
  alt,
  className,
  lazy = true,
  fallbackLabel,
  fallbackColor,
}: ArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`ir-art-fallback${className ? ` ${className}` : ''}`}
        role="img"
        aria-label={alt}
        style={
          fallbackColor
            ? ({ '--ir-fallback-color': fallbackColor } as CSSProperties)
            : undefined
        }
      >
        <Shape kind="hexagon" size={40} color="var(--ir-fallback-color, var(--ir-blue))" />
        {fallbackLabel ? <span>{fallbackLabel}</span> : null}
      </span>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Dialog({ open, onClose, labelledBy, className, children }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    restoreRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusable = () => {
      if (!panel) return [];
      return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.getAttribute('aria-hidden') !== 'true' && element.offsetParent !== null,
      );
    };

    const initial =
      panel?.querySelector<HTMLElement>('[data-autofocus]') ?? getFocusable()[0] ?? panel;
    initial?.focus({ preventScroll: true });

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        panel?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = panel?.contains(active) ?? false;
      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKey, true);
    return () => {
      document.removeEventListener('keydown', handleKey, true);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="ir-portal ir-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseRef.current();
      }}
    >
      <div
        ref={panelRef}
        className={`ir-dialog${className ? ` ${className}` : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
