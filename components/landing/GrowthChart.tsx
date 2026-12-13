import { DOWNLOAD_MILESTONES } from "@/lib/milestones";

const Y_MAX = 27000;
const Y_TICKS = [0, 5000, 10000, 15000, 20000, 25000];
const X_TICKS = [
  { date: "2026-07-13", label: "Jul" },
  { date: "2026-08-01", label: "Aug" },
  { date: "2026-09-01", label: "Sep" },
  { date: "2026-10-01", label: "Oct" },
  { date: "2026-11-01", label: "Nov" },
  { date: "2026-12-01", label: "Dec" },
];

const time = (date: string) => Date.parse(date);
const START = time(DOWNLOAD_MILESTONES[0].date);
const END = Math.max(...DOWNLOAD_MILESTONES.map((m) => time(m.date)));
const x = (date: string) => ((time(date) - START) / (END - START)) * 100;
const y = (value: number) => 100 - (value / Y_MAX) * 100;

// Axis text is HTML, not SVG <text>, so it stays readable at 390px. The
// SVG stretches to the box; non-scaling strokes keep lines and dots true.
export function GrowthChart() {
  const points = DOWNLOAD_MILESTONES.map((m) => `${x(m.date)},${y(m.downloads)}`);

  return (
    <figure>
      <figcaption className="text-sm font-medium text-foreground">
        npm downloads, milestones
      </figcaption>

      <div className="mt-4 grid grid-cols-[2.5rem_1fr] gap-x-2 font-mono text-xs text-muted-foreground">
        <div className="relative h-56 sm:h-72" aria-hidden="true">
          {Y_TICKS.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${y(tick)}%` }}
            >
              {tick === 0 ? "0" : `${tick / 1000}k`}
            </span>
          ))}
        </div>

        <svg
          role="img"
          aria-label="Line chart of npm download milestones, from 0 at launch on Jul 13 to 25,000 in Dec 2026. Values are listed in the table below."
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-56 w-full overflow-visible text-brand sm:h-72"
        >
          {Y_TICKS.map((tick) => (
            <line
              key={tick}
              x1="0"
              x2="100"
              y1={y(tick)}
              y2={y(tick)}
              className="stroke-border"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <polygon
            points={`0,100 ${points.join(" ")} 100,100`}
            fill="currentColor"
            opacity="0.1"
          />
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          {points.map((point) => (
            <path
              key={point}
              d={`M${point}h0`}
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="relative col-start-2 mt-2 h-4" aria-hidden="true">
          {X_TICKS.map((tick, i) => (
            <span
              key={tick.label}
              className={i === 0 ? "absolute" : "absolute -translate-x-1/2"}
              style={{ left: `${x(tick.date)}%` }}
            >
              {tick.label}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
