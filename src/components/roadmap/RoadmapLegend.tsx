export function RoadmapLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono-spec text-mono-label uppercase text-fg-2">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-2 w-2 bg-fg" />
        <span>SHIPPED</span>
      </div>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="status-dot inline-block h-2 w-2 bg-dot-accent"
        />
        <span>NOW</span>
      </div>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 border border-fg bg-bg"
        />
        <span>NEXT (DASHED)</span>
      </div>
    </div>
  );
}
