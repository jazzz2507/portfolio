import { useState } from 'react';
import { IDENTITY, NAV_ITEMS } from '../../data/content';
import { useIstClock } from '../../hooks/useIstClock';
import { useSmoothScroll } from '../../hooks/useLenis';
import { StatusScramble } from '../effects/StatusScramble';
import { Container } from '../ui/Container';
import { EditorialLink } from '../ui/EditorialLink';
import { StatusDot } from '../ui/StatusDot';

export function TopBar() {
  const istTime = useIstClock();
  const { scrollTo } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg transition-none">
      <Container>
        <div className="flex flex-col gap-2 py-3 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:gap-y-2 lg:flex-nowrap">
          <div className="flex items-center justify-between gap-4 shrink-0">
            <a
              href="#top"
              onClick={(event) => handleNavClick(event, '#top')}
              className="editorial-link font-mono-spec text-mono-label uppercase text-fg whitespace-nowrap shrink-0"
            >
              {IDENTITY.fullName}
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden min-h-6 py-2 px-2 font-mono-spec text-mono-label uppercase text-fg"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>

          <div className="md:order-3 lg:order-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-spec text-mono-label uppercase text-fg-2">
            <StatusDot />
            <StatusScramble text={IDENTITY.statusLabel} />
            <span aria-hidden="true" className="text-fg-2">
              ·
            </span>
            <span className="mono-numerals text-fg-2 whitespace-nowrap" aria-label={`Local time ${istTime}`}>
              {istTime}
            </span>
          </div>

          <nav
            aria-label="Primary"
            className="hidden md:flex md:order-2 lg:order-3 items-center gap-6 shrink-0"
          >
            {NAV_ITEMS.map((item) => (
              <EditorialLink
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="font-mono-spec text-mono-label uppercase whitespace-nowrap shrink-0"
              >
                {item.label}
              </EditorialLink>
            ))}
          </nav>
        </div>

        {menuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile"
            className="md:hidden border-t border-rule py-3 flex flex-wrap items-center gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <EditorialLink
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="py-2 font-mono-spec text-mono-label uppercase whitespace-nowrap"
              >
                {item.label}
              </EditorialLink>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
