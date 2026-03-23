import { memo } from "react";
import ThemeToggle from "./ThemeToggle";
import UnitToggle from "./UnitToggle";

export default memo(function Header({ city, country, isDark, onThemeToggle, unit, onUnitToggle }) {
  return (
    <header className="flex items-center justify-between py-6 px-2">
      <div className="flex-1" />
      <div className="flex-1 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">Weather App</h1>
        {city && (
          <p className="text-white/70 mt-1 text-base sm:text-lg">
            {city}, {country}
          </p>
        )}
      </div>
      <div className="flex-1 flex justify-end gap-2">
        <UnitToggle unit={unit} onToggle={onUnitToggle} />
        <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
      </div>
    </header>
  );
});
