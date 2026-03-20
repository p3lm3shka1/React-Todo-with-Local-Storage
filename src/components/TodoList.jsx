import iconCheck from "../../public/images/icon-check.svg";
import iconCross from "../../public/images/icon-cross.svg";

export default function TodoList({ todos, onToggle, onDelete }) {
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
