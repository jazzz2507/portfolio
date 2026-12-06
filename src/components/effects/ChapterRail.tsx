import type { ChapterId } from '../../lib/chapters';
import { CHAPTER_NAV } from '../../lib/chapters';
import { useSmoothScroll } from '../../hooks/useLenis';

export interface ChapterRailProps {
  readonly activeChapter: Exclude<ChapterId, 'footer'>;
}

export function ChapterRail({ activeChapter }: ChapterRailProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <nav
      aria-label="Chapters"
      className="hidden lg:flex fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
    >
      {CHAPTER_NAV.map((item) => {
        const isActive = item.id === activeChapter;
        return (
          <a
            key={item.id}
            href={item.href}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              scrollTo(item.href);
            }}
            className={`group flex items-center gap-2 font-mono-spec text-mono-label uppercase transition-colors duration-150 ease-out min-h-6 ${
              isActive ? 'text-fg font-medium' : 'text-fg-2 hover:text-fg'
            }`}
          >
            <span className="mono-numerals">{item.index}</span>
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className={`h-px bg-bar-accent transition-transform duration-150 ease-out origin-left ${
                isActive ? 'w-6 scale-x-100' : 'w-4 scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
