import { useIstClock } from '../../hooks/useIstClock';
import { StatusDot } from '../ui/StatusDot';

export function TelemetryStrip() {
  const istTime = useIstClock();

  return (
    <div className="border-t border-b border-rule py-3 my-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-3 font-mono-spec text-mono-label uppercase">
      <div>
        <span className="text-fg-2">LOCATION </span>
        <span className="text-fg">CHENNAI, IN</span>
      </div>
      <div className="flex items-center gap-2">
        <StatusDot />
        <span>
          <span className="text-fg-2">STATUS </span>
          <span className="text-fg">OPEN FOR INTERNSHIPS</span>
        </span>
      </div>
      <div>
        <span className="text-fg-2">LOCAL TIME </span>
        <span className="mono-numerals text-fg">{istTime}</span>
      </div>
      <div>
        <span className="text-fg-2">CGPA </span>
        <span className="mono-numerals text-fg">8.99/10</span>
      </div>
      <div>
        <span className="text-fg-2">COLLEGE </span>
        <span className="text-fg">RAJALAKSHMI ENGINEERING COLLEGE</span>
      </div>
    </div>
  );
}
