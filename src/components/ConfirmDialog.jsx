export function ConfirmDialog({ open, title, description, busy, onCancel, onConfirm }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/35 backdrop-blur-sm p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="rise-in w-full max-w-sm rounded-lg bg-surface border border-rust/40 shadow-xl shadow-slate-900/10">
        <div className="px-6 py-5">
          <p className="text-sm font-semibold text-rust mb-2">Konfirmasi Hapus</p>
          <h2 id="confirm-title" className="font-display text-lg font-semibold text-ink mb-2">
            {title}
          </h2>
          <p className="text-sm text-paper-dim">{description}</p>
        </div>
        <div className="flex justify-end gap-3 border-t border-rule-soft px-6 py-4">
          <button
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-paper-dim hover:bg-surface-raised hover:text-ink"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="rounded-lg px-5 py-2 text-sm font-semibold bg-rust text-white hover:bg-rust/80 transition-colors disabled:opacity-50"
          >
            {busy ? "Menghapus..." : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}
