import { memo } from "react";

export default memo(function UnitToggle({ unit, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle temperature unit"
      className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 text-white text-sm font-semibold"
    >
      {unit === "C" ? "°C → °F" : "°F → °C"}
    </button>
  );
});
