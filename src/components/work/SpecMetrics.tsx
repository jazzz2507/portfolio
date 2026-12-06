import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { ProjectMetric } from '../../data/content';
import { useCountUp } from '../../hooks/useCountUp';

interface SingleMetricProps {
  readonly metric: ProjectMetric;
  readonly isInView: boolean;
  readonly reducedMotion: boolean;
}

function SingleMetric({ metric, isInView, reducedMotion }: SingleMetricProps) {
  const countRef = useCountUp(metric.numericValue, isInView, reducedMotion);

  return (
    <div className="border-t border-rule pt-3 pb-3">
      {metric.numericValue !== undefined ? (
        <div className="font-mono-spec mono-numerals text-metric text-fg font-medium">
          <span ref={countRef}>{metric.numericValue}</span>
          {metric.suffix ? <span>{metric.suffix}</span> : null}
        </div>
      ) : (
        <div className="font-mono-spec text-mono-sm text-fg font-medium tracking-wider">
          {metric.textValue}
        </div>
      )}
      <div className="mt-1 font-mono-spec text-mono-label uppercase text-fg-2">
        {metric.label}
      </div>
    </div>
  );
}

export interface SpecMetricsProps {
  readonly metrics: readonly ProjectMetric[];
}

export function SpecMetrics({ metrics }: SpecMetricsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <div ref={containerRef} className="mt-6">
      <div className="pb-2 font-mono-spec text-mono-label uppercase text-fg-2">
        TELEMETRY // SPEC SHEET
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 border-b border-rule">
        {metrics.map((metric) => (
          <SingleMetric
            key={metric.label}
            metric={metric}
            isInView={isInView}
            reducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </div>
  );
}
