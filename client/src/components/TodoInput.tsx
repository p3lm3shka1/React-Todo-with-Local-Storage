import { FormEvent, useState } from "react";

type TodoInputProps = {
  onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAdd(value);
    setValue("");
  };

  return (
    <form className="todo-input" onSubmit={onSubmit}>
      <span className="circle" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Create a new todo..."
      />
    </form>
  );
}
