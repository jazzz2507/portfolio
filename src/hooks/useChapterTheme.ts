import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  CHAPTER_PALETTES,
  interpolatePalette,
  type ChapterId,
  type ChapterPalette,
} from '../lib/chapters';

const SECTION_IDS: Record<ChapterId, string> = {
  hero: 'top',
  work: 'work',
  roadmap: 'roadmap',
  stack: 'stack',
  contact: 'contact',
  footer: 'site-footer',
};

function applyPaletteToRoot(palette: ChapterPalette, metaTheme: HTMLMetaElement | null): void {
  const root = document.documentElement.style;
  root.setProperty('--bg', palette.bg);
  root.setProperty('--surface', palette.surface);
  root.setProperty('--fg', palette.fg);
  root.setProperty('--fg-2', palette.fg2);
  root.setProperty('--fg-3', palette.fg3);
  root.setProperty('--rule', palette.rule);
  root.setProperty('--bar-accent', palette.barAccent);
  if (metaTheme && metaTheme.content !== palette.bg) {
    metaTheme.content = palette.bg;
  }
}

function getDocumentTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY;
}

export function useChapterTheme(): Exclude<ChapterId, 'footer'> {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeChapter, setActiveChapter] = useState<Exclude<ChapterId, 'footer'>>('hero');
  const activeChapterRef = useRef<Exclude<ChapterId, 'footer'>>('hero');
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    const computeAndApply = () => {
      rafRef.current = null;
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const center = scrollY + vh * 0.5;
      const span = vh * 0.25;
      const halfSpan = span * 0.5;

      const workEl = document.getElementById(SECTION_IDS.work);
      const roadmapEl = document.getElementById(SECTION_IDS.roadmap);
      const stackEl = document.getElementById(SECTION_IDS.stack);
      const contactEl = document.getElementById(SECTION_IDS.contact);
      const footerEl = document.getElementById(SECTION_IDS.footer);

      const workTop = workEl ? getDocumentTop(workEl) : Infinity;
      const roadmapTop = roadmapEl ? getDocumentTop(roadmapEl) : Infinity;
      const stackTop = stackEl ? getDocumentTop(stackEl) : Infinity;
      const contactTop = contactEl ? getDocumentTop(contactEl) : Infinity;
      const footerHeight = footerEl ? footerEl.getBoundingClientRect().height : 88;

      const minAfterContactLock = contactTop - vh * 0.375 + 40;
      const footerStart = Math.max(
        minAfterContactLock,
        maxScroll - Math.min(footerHeight * 1.1, vh * 0.22),
      );
      const footerEnd = Math.max(footerStart + 1, maxScroll);

      let palette: ChapterPalette = CHAPTER_PALETTES.hero;
      let nextActive: Exclude<ChapterId, 'footer'> = 'hero';

      if (maxScroll > 0 && scrollY >= footerStart && contactEl) {
        const rawT = (scrollY - footerStart) / (footerEnd - footerStart);
        const t = prefersReducedMotion ? (rawT >= 0.5 ? 1 : 0) : rawT;
        palette = interpolatePalette(CHAPTER_PALETTES.contact, CHAPTER_PALETTES.footer, t);
        nextActive = 'contact';
      } else if (center >= contactTop - halfSpan) {
        const rawT = (center - (contactTop - halfSpan)) / span;
        const t = prefersReducedMotion ? (rawT >= 0.5 ? 1 : 0) : rawT;
        palette = interpolatePalette(CHAPTER_PALETTES.stack, CHAPTER_PALETTES.contact, t);
        nextActive = rawT >= 0.5 ? 'contact' : 'stack';
      } else if (center >= stackTop - halfSpan) {
        const rawT = (center - (stackTop - halfSpan)) / span;
        const t = prefersReducedMotion ? (rawT >= 0.5 ? 1 : 0) : rawT;
        palette = interpolatePalette(CHAPTER_PALETTES.roadmap, CHAPTER_PALETTES.stack, t);
        nextActive = rawT >= 0.5 ? 'stack' : 'roadmap';
      } else if (center >= roadmapTop - halfSpan) {
        const rawT = (center - (roadmapTop - halfSpan)) / span;
        const t = prefersReducedMotion ? (rawT >= 0.5 ? 1 : 0) : rawT;
        palette = interpolatePalette(CHAPTER_PALETTES.work, CHAPTER_PALETTES.roadmap, t);
        nextActive = rawT >= 0.5 ? 'roadmap' : 'work';
      } else if (center >= workTop - halfSpan) {
        const rawT = (center - (workTop - halfSpan)) / span;
        const t = prefersReducedMotion ? (rawT >= 0.5 ? 1 : 0) : rawT;
        palette = interpolatePalette(CHAPTER_PALETTES.hero, CHAPTER_PALETTES.work, t);
        nextActive = rawT >= 0.5 ? 'work' : 'hero';
      }

      applyPaletteToRoot(palette, metaTheme);

      if (nextActive !== activeChapterRef.current) {
        activeChapterRef.current = nextActive;
        setActiveChapter(nextActive);
      }
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(computeAndApply);
    };

    computeAndApply();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReducedMotion]);

  return activeChapter;
}
