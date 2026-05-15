import type { Filter } from "../types";

const options: Filter[] = ["all", "active", "completed"];

type FiltersProps = {
  current: Filter;
  onChange: (value: Filter) => void;
};

export default function Filters({ current, onChange }: FiltersProps) {
  return (
    <div className="filters">
      {options.map((opt) => (
        <button
          key={opt}
          className={current === opt ? "active" : ""}
          onClick={() => onChange(opt)}
        >
          {opt[0].toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
}
