import { LineReveal } from '../effects/LineReveal';

export interface SectionHeaderProps {
  readonly index: string;
  readonly label: string;
  readonly title: string;
  readonly headingId: string;
}

export function SectionHeader({
  index,
  label,
  title,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="border-t border-rule pt-6 pb-8 md:pt-8 md:pb-12">
      <div className="grid grid-cols-12 gap-x-4 gap-y-4 md:gap-x-6 items-baseline">
        <div className="col-span-12 md:col-span-3 flex items-baseline gap-2">
          <span className="font-mono-spec mono-numerals text-h3 text-bar-accent font-medium">
            {index}
          </span>
          <span className="font-mono-spec text-mono-label uppercase text-fg-2">
            — {label}
          </span>
        </div>
        <div className="col-span-12 md:col-span-9">
          <LineReveal
            as="h2"
            id={headingId}
            lines={[title.toUpperCase()]}
            className="font-display font-bold uppercase text-h2 text-fg"
          />
        </div>
      </div>
    </div>
  );
}
