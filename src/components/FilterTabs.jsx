const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "active", label: "Aktif" },
  { key: "completed", label: "Selesai" },
];

export function FilterTabs({ value, onChange, counts }) {
  return (
    <div className="flex rounded-lg bg-white/55 p-1 shadow-inner shadow-stone-300/40" role="tablist" aria-label="Filter todo">
      {FILTERS.map((f) => {
        const active = value === f.key;
        return (
          <button
            key={f.key}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.key)}
            className={[
              "rounded-md px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-[#fff7b8] text-ink shadow-sm shadow-stone-300/60"
                : "bg-transparent text-paper-dim hover:text-ink",
            ].join(" ")}
          >
            {f.label}
            <span className={["ml-2", active ? "text-brass" : "text-paper-dim"].join(" ")}>
              {counts[f.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
