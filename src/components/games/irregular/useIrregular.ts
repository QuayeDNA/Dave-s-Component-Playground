import { useEffect, useState } from 'react';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

type ScrollState = {
  active: string;
  progress: number;
  scrolled: boolean;
};

const REVEAL_SELECTOR = [
  '.ir-chapter__head',
  '.ir-overview__glance',
  '.ir-stats__item',
  '.ir-facts__item',
  '.ir-overview__contents',
  '.ir-toc > li',
  '.ir-premise__lead',
  '.ir-premise__block',
  '.ir-premise__aside',
  '.ir-pillar',
  '.ir-arc__item',
  '.ir-atlas__main',
  '.ir-zone',
  '.ir-cast__rail',
  '.ir-cast__panel',
  '.ir-act',
  '.ir-chronicle',
  '.ir-mechanic',
  '.ir-mechanics ~ .ir-callout',
  '.ir-gallery__item',
  '.ir-swatch',
  '.ir-principle',
  '.ir-audio__item',
  '.ir-motif',
  '.ir-lore__browse',
  '.ir-lore__reader',
].join(',');

export function useRevealOnScroll(): void {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.getElementById('ir-main');
    if (!root) return;

    const elements = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (elements.length === 0) return;

    const siblingCounts = new Map<Element | null, number>();
    for (const element of elements) {
      element.classList.add('ir-reveal');
      const parent = element.parentElement;
      const index = siblingCounts.get(parent) ?? 0;
      siblingCounts.set(parent, index + 1);
      const delay = Math.min(index, 5) * 55;
      if (delay > 0) element.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    for (const element of elements) observer.observe(element);

    return () => {
      observer.disconnect();
      for (const element of elements) {
        element.classList.remove('ir-reveal', 'is-revealed');
        element.style.removeProperty('--reveal-delay');
      }
    };
  }, []);
}

export function useScrollSpy(ids: readonly string[], offset = 120): ScrollState {
  const [state, setState] = useState<ScrollState>({
    active: ids[0] ?? '',
    progress: 0,
    scrolled: false,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null);
      if (sections.length === 0) return;

      const scrollY = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      const threshold = scrollY + offset;

      let current = sections[0].id;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= threshold) current = section.id;
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }

      setState((previous) => {
        if (
          previous.active === current &&
          Math.abs(previous.progress - progress) < 0.002 &&
          previous.scrolled === (scrollY > 24)
        ) {
          return previous;
        }
        return { active: current, progress, scrolled: scrollY > 24 };
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids, offset]);

  return state;
}
