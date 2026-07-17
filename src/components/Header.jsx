export function Header({ total, openCount, loading = false }) {
  const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="mb-8">
      <div className="flex items-end justify-between gap-5 flex-wrap">
        <div>
          <p className="text-sm font-medium text-brass mb-2">
            Berkas Tugas Harian
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-ink tracking-normal">
            Papan Note Tugas
          </h1>
        </div>
        <div className="note-paper relative min-w-56 rounded-sm border border-stone-300/70 px-5 py-4 text-right text-sm text-paper-dim">
          {loading ? (
            <div className="space-y-2">
              <div className="skeleton-shimmer ml-auto h-4 w-32 rounded bg-stone-300/30" />
              <div className="skeleton-shimmer ml-auto h-4 w-44 rounded bg-stone-300/30" />
            </div>
          ) : (
            <>
              <p>Dibuka {today}</p>
              <p>
                {total} berkas total -{" "}
                <span className="font-bold text-brass">{openCount} belum tuntas</span>
              </p>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
