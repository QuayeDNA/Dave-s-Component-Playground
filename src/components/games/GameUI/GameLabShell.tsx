import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface GameLabShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
  children: ReactNode;
}

export const GameLabShell: React.FC<GameLabShellProps> = ({
  eyebrow,
  title,
  subtitle,
  accent,
  children,
}) => (
  <div
    className="gameui-page relative min-h-screen overflow-hidden"
    style={{ background: 'var(--t-ember-900)', color: 'var(--t-bone)' }}
  >
    <div className="relative z-10 mx-auto w-full max-w-275 px-5 pb-16 pt-7 sm:px-8 sm:pb-20 sm:pt-10">
      <Link
        to="/games"
        className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] opacity-70 transition-opacity hover:opacity-100"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--t-bone-soft)' }}
      >
        <ArrowLeft size={12} aria-hidden="true" />
        ALL GAMES
      </Link>

      <header
        className="relative mt-10 border-b pb-10 sm:mt-12 sm:pb-14"
        style={{ borderColor: 'var(--t-line-strong)' }}
      >
        <p
          className="text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: 'var(--font-mono)', color: accent }}
        >
          {eyebrow}
        </p>
        <h1
          className="mt-3 leading-[0.82]"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4rem, 12vw, 8.5rem)',
            letterSpacing: '0.02em',
            color: 'var(--t-bone)',
          }}
        >
          {title}
        </h1>
        <p
          className="mt-4 max-w-2xl leading-snug"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.05rem, 2.4vw, 1.5rem)',
            color: 'var(--t-bone-soft)',
          }}
        >
          {subtitle}
        </p>
      </header>

      <main className="pt-12 sm:pt-16">{children}</main>

      <footer
        className="mt-16 border-t pt-6 text-[9px] uppercase tracking-[0.3em]"
        style={{
          borderColor: 'var(--t-line)',
          fontFamily: 'var(--font-mono)',
          color: 'var(--t-bone-faint)',
        }}
      >
        INTERACTIVE LAB · DRAFT 1 · UI SYSTEMS
      </footer>
    </div>
  </div>
);
