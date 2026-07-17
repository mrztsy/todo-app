import { PRIORITY_META, formatDueDate } from "../lib/priority";

const NOTE_STYLES = [
  { bg: "#fff7b8", tape: "#f9d56e", angle: "-1.1deg" },
  { bg: "#dff4ff", tape: "#9adcf2", angle: "0.8deg" },
  { bg: "#e7f7d9", tape: "#b7df91", angle: "-0.6deg" },
  { bg: "#ffe1dd", tape: "#f4aaa2", angle: "1deg" },
  { bg: "#efe4ff", tape: "#cab2f4", angle: "-0.9deg" },
  { bg: "#fff0cf", tape: "#edc77d", angle: "0.6deg" },
];

export function TodoRow({ todo, index, busy, onToggle, onEdit, onDelete }) {
  const priority = PRIORITY_META[todo.priority] || PRIORITY_META.low;
  const due = formatDueDate(todo.dueDate);
  const note = NOTE_STYLES[index % NOTE_STYLES.length];

  return (
    <li
      className="note-paper relative flex min-h-[250px] flex-col overflow-visible rounded-sm border border-stone-300/70 px-5 pb-5 pt-7"
      style={{
        "--note-bg": note.bg,
        "--note-tape": note.tape,
        "--note-angle": note.angle,
      }}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <button
          onClick={() => onToggle(todo)}
          disabled={busy}
          aria-pressed={todo.completed}
          aria-label={todo.completed ? "Tandai belum selesai" : "Tandai selesai"}
          className={[
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-black transition-colors disabled:opacity-40",
            todo.completed
              ? "border-rust bg-rust text-white"
              : "border-stone-400/70 bg-white/40 text-transparent hover:border-sage",
          ].join(" ")}
        >
          OK
        </button>

        <span className="text-xs font-black text-paper-dim">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2
            className={[
              "font-note text-3xl font-normal leading-tight text-ink",
              todo.completed ? "line-through decoration-2 decoration-rust/70" : "",
            ].join(" ")}
          >
            {todo.title}
          </h2>
          <span
            className="shrink-0 rounded-full border bg-white/45 px-2.5 py-1 text-xs font-bold"
            style={{ color: priority.color, borderColor: priority.color }}
          >
            {priority.label}
          </span>
        </div>

        {todo.description && (
          <p className="font-note text-xl leading-7 text-ink/75">{todo.description}</p>
        )}
      </div>

      <div className="mt-5 flex items-end gap-3 border-t border-stone-400/20 pt-4">
        <div className="min-w-0 flex-1">
          {due && <p className="text-xs font-semibold text-paper-dim">Jatuh tempo - {due}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onEdit(todo)}
              disabled={busy}
              className="text-xs font-black text-brass hover:text-brass-soft transition-colors disabled:opacity-40"
            >
              Ubah
            </button>
            <button
              onClick={() => onDelete(todo)}
              disabled={busy}
              className="text-xs font-black text-rust hover:text-ink transition-colors disabled:opacity-40"
            >
              Hapus
            </button>
          </div>
        </div>

        {todo.completed && <span className="stamp-done stamp-anim shrink-0">Selesai</span>}
      </div>

      {busy && (
        <div className="absolute inset-0 rounded-sm bg-white/70 flex items-center justify-center text-xs font-black text-paper-dim">
          Memproses...
        </div>
      )}
    </li>
  );
}
