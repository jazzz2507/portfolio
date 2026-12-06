import { useSmoothScroll } from '../../hooks/useLenis';
import { Container } from '../ui/Container';
import { EditorialLink } from '../ui/EditorialLink';

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer id="site-footer" className="border-t border-rule py-8">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center font-mono-spec text-mono-label uppercase text-fg-2">
          <p className="mono-numerals">© 2026 JASHWANTH S · CHENNAI, IN</p>
          <EditorialLink
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollTo('#top');
            }}
            className="font-mono-spec text-mono-label uppercase"
          >
            BACK TO TOP ↑
          </EditorialLink>
        </div>
      </Container>
    </footer>
  );
}
