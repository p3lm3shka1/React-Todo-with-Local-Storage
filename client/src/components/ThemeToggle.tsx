import iconMoon from "/images/icon-moon.svg";
import iconSun from "/images/icon-sun.svg";

type ThemeToggleProps = {
  theme: "dark" | "light";
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button className="theme-btn" onClick={onToggle} aria-label="Toggle theme">
      <img src={theme === "dark" ? iconSun : iconMoon} alt="theme-icon" />
    </button>
  );
}
