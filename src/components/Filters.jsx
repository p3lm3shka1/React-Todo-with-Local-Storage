const options = ["all", "active", "completed"];

export default function Filters({ current, onChange }) {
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
