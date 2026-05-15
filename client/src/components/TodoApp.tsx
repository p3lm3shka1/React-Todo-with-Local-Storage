import { useEffect, useMemo, useState } from "react";
import {
  clearCompleted,
  createTodo,
  deleteTodo,
  getTodos,
  reorderTodos,
  updateTodo,
} from "../api/todos";
import type { Filter, Todo } from "../types";
import Filters from "./Filters";
import ThemeToggle from "./ThemeToggle";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import Attribution from "./Attribution";
import useLocalStorage from "./hook/useLocalStorage";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");
  const [theme, setTheme] = useLocalStorage<"dark" | "light">("theme", "dark");

  useEffect(() => {
    let ignore = false;

    getTodos()
      .then((serverTodos) => {
        if (!ignore) {
          setTodos(serverTodos);
        }
      })
      .catch((error) => {
        console.error("Failed to load todos", error);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return todos.filter((todo) => !todo.completed);
    }

    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    }

    return todos;
  }, [todos, filter]);

  const itemsLeft = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos],
  );

  const addTodo = async (text: string) => {
    const trimmed = text.trim();

    if (!trimmed) {
      return;
    }

    const previousTodos = todos;
    const optimisticTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      order: 0,
    };

    setTodos((current) => [
      optimisticTodo,
      ...current.map((todo) => ({ ...todo, order: todo.order + 1 })),
    ]);

    try {
      const savedTodo = await createTodo(trimmed);
      setTodos((current) =>
        current.map((todo) => (todo.id === optimisticTodo.id ? savedTodo : todo)),
      );
    } catch (error) {
      console.error("Failed to create todo", error);
      setTodos(previousTodos);
    }
  };

  const toggleTodo = async (id: string) => {
    const previousTodos = todos;

    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );

    try {
      const target = previousTodos.find((todo) => todo.id === id);
      if (!target) {
        return;
      }
      await updateTodo(id, { completed: !target.completed });
    } catch (error) {
      console.error("Failed to toggle todo", error);
      setTodos(previousTodos);
    }
  };

  const removeTodo = async (id: string) => {
    const previousTodos = todos;
    setTodos((current) => current.filter((todo) => todo.id !== id));

    try {
      await deleteTodo(id);
    } catch (error) {
      console.error("Failed to delete todo", error);
      setTodos(previousTodos);
    }
  };

  const removeCompletedTodos = async () => {
    const previousTodos = todos;
    setTodos((current) => current.filter((todo) => !todo.completed));

    try {
      await clearCompleted();
    } catch (error) {
      console.error("Failed to clear completed todos", error);
      setTodos(previousTodos);
    }
  };

  const handleReorder = async (orderedIds: string[]) => {
    const previousTodos = todos;
    const byId = new Map(previousTodos.map((todo) => [todo.id, todo]));
    const reordered = orderedIds
      .map((id, index) => {
        const todo = byId.get(id);
        if (!todo) {
          return null;
        }

        return {
          ...todo,
          order: index,
        };
      })
      .filter((todo): todo is Todo => todo !== null);

    const reorderedSet = new Set(reordered.map((todo) => todo.id));
    const missing = previousTodos.filter((todo) => !reorderedSet.has(todo.id));
    const nextTodos = [...reordered, ...missing].map((todo, index) => ({
      ...todo,
      order: index,
    }));

    setTodos(nextTodos);

    try {
      await reorderTodos({ orderedIds: nextTodos.map((todo) => todo.id) });
    } catch (error) {
      console.error("Failed to reorder todos", error);
      setTodos(previousTodos);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <main className={`app ${theme}`}>
      <section className="hero" />

      <section className="todo-wrapper">
        <header className="todo-header">
          <h1>TODO</h1>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <TodoInput onAdd={addTodo} />

        <div className="todo-card">
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={removeTodo}
            onReorder={handleReorder}
            canReorder={filter === "all"}
          />

          <div className="todo-footer">
            <span>{itemsLeft} items left</span>

            <Filters current={filter} onChange={setFilter} />

            <button className="clear-btn" onClick={removeCompletedTodos}>
              Clear Completed
            </button>
          </div>
        </div>
        <div className="filters-mobile">
          <Filters current={filter} onChange={setFilter} />
        </div>
      </section>
      <Attribution />
    </main>
  );
}
