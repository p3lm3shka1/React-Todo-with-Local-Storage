import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Todo } from "../types/todo.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DATA_PATH = join(__dirname, "..", "..", "data", "todos.json");

let writeChain: Promise<void> = Promise.resolve();

export async function readTodos(): Promise<Todo[]> {
  const raw = await readFile(DATA_PATH, "utf-8");
  const todos = JSON.parse(raw) as Todo[];
  return todos.sort((a, b) => a.order - b.order);
}

export function writeTodos(todos: Todo[]): Promise<void> {
  const normalized = todos.map((todo, index) => ({
    ...todo,
    order: index,
  }));

  writeChain = writeChain.then(() =>
    writeFile(DATA_PATH, `${JSON.stringify(normalized, null, 2)}\n`, "utf-8"),
  );

  return writeChain;
}
