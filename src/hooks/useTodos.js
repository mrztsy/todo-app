import { useCallback, useEffect, useState } from "react";
import { todoApi } from "../lib/api";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mutatingId, setMutatingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoApi.list();
      setTodos(data ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const createTodo = useCallback(
    async (payload) => {
      setActionError(null);
      try {
        await todoApi.create(payload);
        await refetch();
        return true;
      } catch (err) {
        setActionError(err.message);
        return false;
      }
    },
    [refetch],
  );

  const updateTodo = useCallback(
    async (id, payload) => {
      setActionError(null);
      setMutatingId(id);
      try {
        await todoApi.update(id, payload);
        await refetch();
        return true;
      } catch (err) {
        setActionError(err.message);
        return false;
      } finally {
        setMutatingId(null);
      }
    },
    [refetch],
  );

  const deleteTodo = useCallback(
    async (id) => {
      setActionError(null);
      setMutatingId(id);
      try {
        await todoApi.remove(id);
        await refetch();
        return true;
      } catch (err) {
        setActionError(err.message);
        return false;
      } finally {
        setMutatingId(null);
      }
    },
    [refetch],
  );

  return {
    todos,
    loading,
    error,
    actionError,
    clearActionError: () => setActionError(null),
    mutatingId,
    refetch,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
