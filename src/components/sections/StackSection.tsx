import { memo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { STACK_GROUPS, type StackRow } from '../../data/content';
import { HERO_SPRING, SCROLL_VIEWPORT } from '../../lib/motion';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

interface StackTableRowProps {
  readonly row: StackRow;
  readonly reducedMotion: boolean;
}

function StackTableRow({ row, reducedMotion }: StackTableRowProps) {
  const rowRef = useRef<HTMLTableRowElement | null>(null);
  const isCentered = useInView(rowRef, { margin: '-40% 0px -40% 0px' });

  return (
    <tr ref={rowRef} className="border-t border-rule">
      <th
        scope="row"
        className={`block w-full pt-4 pb-1 md:table-cell md:w-1/4 md:py-6 md:pr-6 align-top font-mono-spec text-mono-label uppercase font-normal transition-colors duration-150 ease-out ${
          isCentered ? 'text-fg font-medium' : 'text-fg-2'
        }`}
      >
        {row.category}
      </th>
      <td className="block w-full pb-4 pt-1 md:table-cell md:w-3/4 md:py-6 align-top font-mono-spec text-mono-sm text-fg">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {row.items.map((item, index) => (
            <motion.span
              key={item}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
              whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={
                reducedMotion
                  ? { duration: 0.15, delay: index * 0.02 }
                  : { ...HERO_SPRING, delay: index * 0.04 }
              }
              className="inline-flex items-baseline"
            >
              <span className="stack-entry">{item}</span>
              {index < row.items.length - 1 && (
                <span aria-hidden="true" className="text-fg-2">
                  ,
                </span>
              )}
            </motion.span>
          ))}
        </div>
      </td>
    </tr>
  );
}

export const StackSection = memo(function StackSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="stack" aria-labelledby="stack-heading" className="py-24 lg:py-40">
      <Container>
        <SectionHeader
          index="04"
          label="STACK"
          title="Core Stack"
          headingId="stack-heading"
        />

        <table className="w-full border-collapse text-left">
          <caption className="visually-hidden">
            Core technical stack grouped by discipline
          </caption>
          <tbody className="border-b border-rule">
            {STACK_GROUPS.map((row) => (
              <StackTableRow
                key={row.category}
                row={row}
                reducedMotion={prefersReducedMotion}
              />
            ))}
          </tbody>
        </table>
      </Container>
    </section>
  );
});
