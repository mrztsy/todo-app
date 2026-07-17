import { useEffect, useState } from "react";

const EMPTY = { title: "", description: "", priority: "low", dueDate: "" };

export function TodoModal({ open, mode, initial, submitting, error, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? {
              title: initial.title || "",
              description: initial.description || "",
              priority: initial.priority || "low",
              dueDate: initial.dueDate ? initial.dueDate.slice(0, 10) : "",
            }
          : EMPTY,
      );
      setTouched(false);
    }
  }, [open, initial]);

  if (!open) return null;

  const titleInvalid = touched && form.title.trim().length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (form.title.trim().length === 0) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      priority: form.priority,
      dueDate: form.dueDate || undefined,
    };
    onSubmit(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/35 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="todo-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="rise-in w-full max-w-md rounded-lg bg-surface border border-rule shadow-xl shadow-slate-900/10">
        <div className="flex items-center justify-between border-b border-rule-soft px-6 py-4">
          <p className="text-sm font-semibold text-brass">
            {mode === "edit" ? "Ubah Todo" : "Todo Baru"}
          </p>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-md px-2 py-1 text-paper-dim hover:bg-surface-raised hover:text-ink text-lg leading-none"
          >
            x
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <h2 id="todo-modal-title" className="sr-only">
            {mode === "edit" ? "Ubah todo" : "Tambah todo baru"}
          </h2>

          <div>
            <label className="block text-xs font-semibold text-paper-dim mb-1.5">
              Judul
            </label>
            <input
              autoFocus
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              onBlur={() => setTouched(true)}
              maxLength={100}
              placeholder="Apa yang perlu dikerjakan?"
              className={[
                "w-full rounded-lg bg-surface border px-3 py-2.5 text-sm text-ink placeholder:text-paper-dim/70",
                titleInvalid ? "border-rust" : "border-rule",
              ].join(" ")}
            />
            {titleInvalid && (
              <p className="text-xs text-rust mt-1">Judul tidak boleh kosong.</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-paper-dim mb-1.5">
              Deskripsi
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              placeholder="Catatan tambahan (opsional)"
              className="w-full rounded-lg bg-surface border border-rule px-3 py-2.5 text-sm text-ink placeholder:text-paper-dim/70 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-paper-dim mb-1.5">
                Prioritas
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full rounded-lg bg-surface border border-rule px-3 py-2.5 text-sm text-ink"
              >
                <option value="low">Rendah</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-paper-dim mb-1.5">
                Jatuh Tempo
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full rounded-lg bg-surface border border-rule px-3 py-2.5 text-sm text-ink"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg text-sm text-rust border border-rust/40 bg-rust/10 px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-paper-dim hover:bg-surface-raised hover:text-ink"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg px-5 py-2 text-sm font-semibold bg-brass text-white hover:bg-brass-soft transition-colors disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : mode === "edit" ? "Simpan Perubahan" : "Tambah Todo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
