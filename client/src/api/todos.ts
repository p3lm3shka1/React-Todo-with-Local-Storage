import type { Todo } from "../types";

type ReorderPayload = {
  orderedIds: string[];
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function getTodos(): Promise<Todo[]> {
  return request<Todo[]>("/api/todos");
}

export function createTodo(text: string): Promise<Todo> {
  return request<Todo>("/api/todos", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export function updateTodo(
  id: string,
  patch: Partial<Pick<Todo, "text" | "completed">>,
): Promise<Todo> {
  return request<Todo>(`/api/todos/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function deleteTodo(id: string): Promise<void> {
  return request<void>(`/api/todos/${id}`, {
    method: "DELETE",
  });
}

export function clearCompleted(): Promise<Todo[]> {
  return request<Todo[]>("/api/todos/clear-completed", {
    method: "POST",
  });
}

export function reorderTodos(payload: ReorderPayload): Promise<Todo[]> {
  return request<Todo[]>("/api/todos/reorder", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
