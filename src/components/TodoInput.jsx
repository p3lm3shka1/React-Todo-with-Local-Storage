import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    onAdd(value);
    setValue("");
  };

  const inputTextChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <form className="todo-input" onSubmit={onSubmit}>
      <span className="circle" />
      <input
        value={value}
        onChange={inputTextChange}
        placeholder="Create a new todo..."
      />
    </form>
  );
}
