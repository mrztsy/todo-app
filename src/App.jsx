import { useMemo, useState } from "react";
import { useTodos } from "./hooks/useTodos";
import { Header } from "./components/Header";
import { FilterTabs } from "./components/FilterTabs";
import { TodoRow } from "./components/TodoRow";
import { TodoModal } from "./components/TodoModal";
import { ConfirmDialog } from "./components/ConfirmDialog";
import {
  EmptyState,
  ErrorBanner,
  LoadingList,
  ToolbarSkeleton,
} from "./components/StatusViews";

export default function App() {
  const {
    todos,
    loading,
    error,
    actionError,
    clearActionError,
    mutatingId,
    refetch,
    createTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();

  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [editingTodo, setEditingTodo] = useState(null);
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos],
  );

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const openAddModal = () => {
    clearActionError();
    setModalMode("add");
    setEditingTodo(null);
    setModalOpen(true);
  };

  const openEditModal = (todo) => {
    clearActionError();
    setModalMode("edit");
    setEditingTodo(todo);
    setModalOpen(true);
  };

  const closeModal = () => {
    if (modalSubmitting) return;
    setModalOpen(false);
  };

  const handleModalSubmit = async (payload) => {
    setModalSubmitting(true);
    const ok =
      modalMode === "edit"
        ? await updateTodo(editingTodo.id, payload)
        : await createTodo(payload);
    setModalSubmitting(false);
    if (ok) setModalOpen(false);
  };

  const handleToggle = (todo) =>
    updateTodo(todo.id, { completed: !todo.completed });

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    const ok = await deleteTodo(pendingDelete.id);
    setDeleting(false);
    if (ok) setPendingDelete(null);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 sm:py-12">
        <Header total={todos.length} openCount={counts.active} loading={loading} />

        <main>
          <div className="flex flex-col gap-4 rounded-xl border border-rule bg-white/70 px-4 py-4 shadow-sm shadow-stone-300/40 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-5">
            {loading ? (
              <ToolbarSkeleton />
            ) : (
              <>
                <FilterTabs value={filter} onChange={setFilter} counts={counts} />
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center justify-center rounded-lg bg-brass px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition-colors hover:bg-brass-soft shrink-0"
                >
                  + Berkas Baru
                </button>
              </>
            )}
          </div>

          <section className="py-5">
            {loading && <LoadingList />}

            {!loading && error && (
              <ErrorBanner message={error} onRetry={refetch} />
            )}

            {!loading && !error && visibleTodos.length === 0 && (
              <EmptyState filter={filter} />
            )}

            {!loading && !error && visibleTodos.length > 0 && (
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleTodos.map((todo, i) => (
                  <TodoRow
                    key={todo.id}
                    todo={todo}
                    index={i}
                    busy={mutatingId === todo.id}
                    onToggle={handleToggle}
                    onEdit={openEditModal}
                    onDelete={setPendingDelete}
                  />
                ))}
              </ul>
            )}
          </section>
        </main>

        <p className="text-center text-xs text-paper-dim mt-8">
          Praktikum FullStack Todo App - Tugas 11
        </p>
      </div>

      <TodoModal
        open={modalOpen}
        mode={modalMode}
        initial={editingTodo}
        submitting={modalSubmitting}
        error={actionError}
        onClose={closeModal}
        onSubmit={handleModalSubmit}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        busy={deleting}
        title={pendingDelete?.title}
        description="Todo yang dihapus tidak dapat dikembalikan. Yakin ingin melanjutkan?"
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
