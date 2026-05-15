import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { readTodos, writeTodos } from "../data-access/todoRepository.js";
import type { Todo } from "../types/todo.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

router.get("/todos", async (_req, res, next) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (error) {
    next(error);
  }
});

router.post("/todos", async (req, res, next) => {
  try {
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";

    if (!text) {
      res.status(400).json({ message: "text is required" });
      return;
    }

    const todos = await readTodos();
    const nextTodos: Todo[] = todos.map((todo) => ({
      ...todo,
      order: todo.order + 1,
    }));

    const todo: Todo = {
      id: uuidv4(),
      text,
      completed: false,
      order: 0,
    };

    await writeTodos([todo, ...nextTodos]);
    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
});

router.patch("/todos/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const patch = req.body as Partial<Pick<Todo, "text" | "completed">>;
    const todos = await readTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index < 0) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    const current = todos[index];
    const nextText =
      typeof patch.text === "string" ? patch.text.trim() : current.text;

    if (!nextText) {
      res.status(400).json({ message: "text cannot be empty" });
      return;
    }

    const updated: Todo = {
      ...current,
      text: nextText,
      completed:
        typeof patch.completed === "boolean" ? patch.completed : current.completed,
    };

    todos[index] = updated;
    await writeTodos(todos);
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/todos/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const todos = await readTodos();
    const nextTodos = todos.filter((todo) => todo.id !== id);

    if (nextTodos.length === todos.length) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    await writeTodos(nextTodos);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.post("/todos/clear-completed", async (_req, res, next) => {
  try {
    const todos = await readTodos();
    const activeTodos = todos.filter((todo) => !todo.completed);

    await writeTodos(activeTodos);
    res.json(activeTodos.map((todo, index) => ({ ...todo, order: index })));
  } catch (error) {
    next(error);
  }
});

router.put("/todos/reorder", async (req, res, next) => {
  try {
    const rawOrderedIds = req.body?.orderedIds;
    const orderedIds: string[] = Array.isArray(rawOrderedIds)
      ? rawOrderedIds.filter((id: unknown): id is string => typeof id === "string")
      : [];

    if (!Array.isArray(rawOrderedIds) || rawOrderedIds.length !== orderedIds.length) {
      res.status(400).json({ message: "orderedIds must be a string array" });
      return;
    }

    const todos = await readTodos();
    const todoById = new Map(todos.map((todo) => [todo.id, todo]));

    const reordered = orderedIds
      .map((id) => todoById.get(id))
      .filter((todo): todo is Todo => Boolean(todo));

    const reorderedSet = new Set(reordered.map((todo) => todo.id));
    const missing = todos.filter((todo) => !reorderedSet.has(todo.id));
    const normalized = [...reordered, ...missing].map((todo, index) => ({
      ...todo,
      order: index,
    }));

    await writeTodos(normalized);
    res.json(normalized);
  } catch (error) {
    next(error);
  }
});

export default router;
