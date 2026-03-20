import iconMoon from "../../public/images/icon-moon.svg";
import iconSun from "../../public/images/icon-sun.svg";

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-btn" onClick={onToggle} aria-label="Toggle theme">
      <img src={theme === "dark" ? iconSun : iconMoon} alt="theme-icon" />
    </button>
  );
}
