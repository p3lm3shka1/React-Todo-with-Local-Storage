import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import iconCheck from "/images/icon-check.svg";
import iconCross from "/images/icon-cross.svg";
import type { Todo } from "../types";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (orderedIds: string[]) => void;
  canReorder: boolean;
};

type SortableTodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function SortableTodoItem({ todo, onToggle, onDelete }: SortableTodoItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: todo.id });

  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`todo-item ${todo.completed ? "completed" : ""}`}
      {...attributes}
      {...listeners}
    >
      <button className="check-btn" onClick={() => onToggle(todo.id)}>
        {todo.completed && <img src={iconCheck} alt="icon-check" />}
      </button>

      <span className="todo-text">{todo.text}</span>

      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        <img src={iconCross} alt="Delete todo" />
      </button>
    </li>
  );
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onReorder,
  canReorder,
}: TodoListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = todos.findIndex((todo) => todo.id === active.id);
    const newIndex = todos.findIndex((todo) => todo.id === over.id);

    if (oldIndex < 0 || newIndex < 0) {
      return;
    }

    const nextTodos = arrayMove(todos, oldIndex, newIndex);
    onReorder(nextTodos.map((todo) => todo.id));
  };

  if (!canReorder) {
    return (
      <ul className="todo-list">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <button className="check-btn" onClick={() => onToggle(todo.id)}>
              {todo.completed && <img src={iconCheck} alt="icon-check" />}
            </button>

            <span className="todo-text">{todo.text}</span>

            <button className="delete-btn" onClick={() => onDelete(todo.id)}>
              <img src={iconCross} alt="Delete todo" />
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={todos.map((todo) => todo.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="todo-list">
          {todos.map((todo) => (
            <SortableTodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
