export function EmptyState({ filter }) {
  const copy = {
    all: "Belum ada todo. Tambahkan yang pertama.",
    active: "Tidak ada todo aktif - semua sudah tuntas.",
    completed: "Belum ada todo yang selesai.",
  };
  return (
    <div className="note-paper relative mx-auto max-w-md rounded-sm border border-stone-300/70 px-6 py-16 text-center">
      <p className="font-display text-xl font-semibold text-ink mb-1">Masih Kosong</p>
      <p className="text-sm text-paper-dim/80">{copy[filter]}</p>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="rounded-lg border border-rust/40 bg-rust/10 px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
      <p className="text-sm text-ink">
        <span className="text-rust font-semibold text-xs mr-2">Gagal memuat</span>
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm font-semibold text-brass hover:text-brass-soft shrink-0"
        >
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function ToolbarSkeleton() {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex rounded-lg bg-white/55 p-1 shadow-inner shadow-stone-300/40">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="skeleton-shimmer mx-1 h-9 w-20 rounded-md bg-stone-300/30"
          />
        ))}
      </div>
      <div className="skeleton-shimmer h-10 w-full rounded-lg bg-stone-300/30 sm:w-36" />
    </div>
  );
}

export function LoadingList() {
  const notes = [
    { bg: "#fff7b8", tape: "#f9d56e", angle: "-1deg" },
    { bg: "#dff4ff", tape: "#9adcf2", angle: "0.8deg" },
    { bg: "#e7f7d9", tape: "#b7df91", angle: "-0.6deg" },
    { bg: "#ffe1dd", tape: "#f4aaa2", angle: "1deg" },
    { bg: "#efe4ff", tape: "#cab2f4", angle: "-0.9deg" },
    { bg: "#fff0cf", tape: "#edc77d", angle: "0.6deg" },
  ];

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note, i) => (
        <li
          key={i}
          className="note-paper relative min-h-[250px] rounded-sm border border-stone-300/70 px-5 pb-5 pt-7"
          style={{
            "--note-bg": note.bg,
            "--note-tape": note.tape,
            "--note-angle": note.angle,
          }}
        >
          <div className="mb-4 flex items-start justify-between">
            <div className="skeleton-shimmer h-7 w-7 rounded-full bg-stone-300/30" />
            <div className="skeleton-shimmer h-4 w-6 rounded bg-stone-300/30" />
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="skeleton-shimmer h-8 w-2/3 rounded bg-stone-300/30" />
              <div className="skeleton-shimmer h-7 w-16 rounded-full bg-stone-300/30" />
            </div>
            <div className="space-y-3">
              <div className="skeleton-shimmer h-4 w-full rounded bg-stone-300/25" />
              <div className="skeleton-shimmer h-4 w-5/6 rounded bg-stone-300/25" />
              <div className="skeleton-shimmer h-4 w-3/5 rounded bg-stone-300/25" />
            </div>
            <div className="mt-8 flex items-end justify-between border-t border-stone-400/20 pt-4">
              <div className="space-y-2">
                <div className="skeleton-shimmer h-3 w-28 rounded bg-stone-300/25" />
                <div className="skeleton-shimmer h-3 w-20 rounded bg-stone-300/25" />
              </div>
              <div className="skeleton-shimmer h-16 w-16 rounded-full bg-stone-300/25" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
