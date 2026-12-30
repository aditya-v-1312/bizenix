import type { WorkItem } from "@/lib/site";

/**
 * Clean, bespoke architectural preview graphics representing each actual
 * BIZENIX build/prototype/analytics/research project — avoids generic stock
 * imagery and never fabricates real customer metrics.
 */
export default function ProjectVisual({ type }: { type: WorkItem["visual"] }) {
  if (type === "platform") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0D12] p-6 sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-architectural opacity-50"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[10px] tracking-wider text-mute2">
            bizenix.in
          </span>
        </div>

        <div className="relative z-10 my-6 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
              Websites · AI · Automation
            </span>
          </div>
          <p className="font-display text-xl font-semibold leading-tight text-paper sm:text-2xl">
            Intelligence for the Next Era of Business.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2">
          {["01 Digital", "02 Intelligence", "03 OS Vision"].map((item, i) => (
            <div
              key={item}
              className={`rounded-md border px-2.5 py-2 font-mono text-[9px] uppercase tracking-wider ${
                i === 0
                  ? "border-violet/40 bg-violet/10 text-paper"
                  : "border-white/[0.08] bg-white/[0.02] text-mute2"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "attendance") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0D12] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper">
            Attendance Log · Interface
          </span>
          <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] text-mute2">
            Prototype
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          {[
            { label: "Session Capture", state: "Automated Entry", active: true },
            { label: "SQL Record Sync", state: "Structured Table", active: false },
            { label: "Summary Export", state: "Instant Report", active: false },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    row.active ? "bg-emerald-400/90" : "bg-violet-bright/70"
                  }`}
                />
                <span className="text-xs font-medium text-paper">
                  {row.label}
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-mute2">
                {row.state}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-mute2">
          <span>Python · Streamlit · SQL</span>
          <span>Education Workflow</span>
        </div>
      </div>
    );
  }

  if (type === "logistics") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0D12] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper">
            Logistics BI · Layout View
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-mute2">
            Illustrative Wireframe
          </span>
        </div>

        {/* Abstract schematic bars — clearly decorative layout, no fake figures */}
        <div className="my-5 flex items-end gap-2 h-28 px-1">
          {[42, 68, 52, 84, 62, 76, 48, 90, 66].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm transition-all"
              style={{
                height: `${h}%`,
                background:
                  i === 7 || i === 3
                    ? "rgba(139, 92, 246, 0.7)"
                    : "rgba(255, 255, 255, 0.1)",
              }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["Status Flow", "Route View", "Delay Flags"].map((label) => (
            <div
              key={label}
              className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 font-mono text-[9px] text-mute"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // waste research visual
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0D12] p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper">
          Urban Systems · Research Map
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider text-mute2">
          Power BI · Excel
        </span>
      </div>

      <div className="my-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5">
          <div className="h-1.5 w-10 rounded-full bg-violet-bright/70" />
          <p className="mt-3 text-xs font-medium text-paper">Collection Streams</p>
          <p className="mt-1 text-[11px] text-mute2">Category segmentation</p>
        </div>
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5">
          <div className="h-1.5 w-14 rounded-full bg-white/25" />
          <p className="mt-3 text-xs font-medium text-paper">Gap Analysis</p>
          <p className="mt-1 text-[11px] text-mute2">Handling bottlenecks</p>
        </div>
        <div className="col-span-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-3 flex items-center justify-between">
          <span className="text-xs text-mute">Structured dataset synthesis</span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-violet-bright">
            Findings Report
          </span>
        </div>
      </div>

      <span className="font-mono text-[10px] text-mute2">
        Data Cleaning · Visual Modeling
      </span>
    </div>
  );
}
