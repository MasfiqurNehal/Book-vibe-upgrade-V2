import type { PagesToReadEntry } from "@/lib/books";

const AXIS_MAX = 340;
const AXIS_STEPS = [340, 255, 170, 85, 0];
const PLOT_HEIGHT = 460;

export default function PagesChart({ data }: { data: PagesToReadEntry[] }) {
  return (
    <div className="w-full rounded-3xl bg-[#131313]/[0.03] p-10">
      <div className="flex">
        <div
          className="flex shrink-0 flex-col justify-between pr-4 text-right font-chart text-base text-[#131313]/50"
          style={{ height: PLOT_HEIGHT }}
        >
          {AXIS_STEPS.map((step) => (
            <span key={step}>{step.toString().padStart(2, "0")}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <div
            className="absolute inset-x-0 top-0 flex flex-col justify-between"
            style={{ height: PLOT_HEIGHT }}
          >
            {AXIS_STEPS.map((step) => (
              <div key={step} className="border-t border-dashed border-[#131313]/15" />
            ))}
          </div>

          <div className="relative flex items-end" style={{ height: PLOT_HEIGHT }}>
            {data.map((entry) => {
              const barHeight = Math.max((entry.pages / AXIS_MAX) * PLOT_HEIGHT, 40);
              return (
                <div key={entry.title} className="flex flex-1 flex-col items-center justify-end self-stretch">
                  <div
                    className="w-px flex-1 border-l border-dashed border-[#131313]/15"
                    style={{ marginBottom: barHeight }}
                  />
                  <span
                    className="mb-2 font-chart text-base font-semibold"
                    style={{ color: entry.color }}
                  >
                    {entry.pages}
                  </span>
                  <Spike color={entry.color} height={barHeight} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex pl-[52px]">
        {data.map((entry) => (
          <span
            key={entry.title}
            className="flex-1 text-center font-chart text-base text-[#131313]/50"
          >
            {entry.title}
          </span>
        ))}
      </div>
    </div>
  );
}

function Spike({ color, height }: { color: string; height: number }) {
  const width = 130;
  return (
    <svg
      viewBox={`0 0 ${width} 100`}
      preserveAspectRatio="none"
      width={width}
      height={height}
      className="shrink-0"
    >
      <path
        d={`M0,100 C${width * 0.12},${100 * 0.55} ${width * 0.38},${100 * 0.12} ${width / 2},0 C${
          width * 0.62
        },${100 * 0.12} ${width * 0.88},${100 * 0.55} ${width},100 Z`}
        fill={color}
      />
    </svg>
  );
}
