import { memo } from "react";

export default memo(function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 text-white text-lg"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
});
