import { useMemo } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import Filters from "./Filters";
import ThemeToggle from "./ThemeToggle";
import useLocalStorage from "./hook/UseLocalStorage";
import Attribution from "./Attribution";

const initialTodos = [
  { id: 1, text: "Complete online JavaScript course", completed: true },
  { id: 2, text: "Jog around the park 3x", completed: false },
  { id: 3, text: "10 minutes meditation", completed: false },
  { id: 4, text: "Read for 1 hour", completed: false },
  { id: 5, text: "Pick up groceries", completed: false },
  { id: 6, text: "Complete Todo App on Frontend Mentor", completed: false },
];

export default function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos", initialTodos);
  const [filter, setFilter] = useLocalStorage("filter", "all");
  const [theme, setTheme] = useLocalStorage("theme", "dark");

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const itemsLeft = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos],
  );

  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos((prev) => [
      { id: Date.now(), text: text.trim(), completed: false },
      ...prev,
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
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
            onDelete={deleteTodo}
          />

          <div className="todo-footer">
            <span>{itemsLeft} items left</span>

            <Filters current={filter} onChange={setFilter} />

            <button className="clear-btn" onClick={clearCompleted}>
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
