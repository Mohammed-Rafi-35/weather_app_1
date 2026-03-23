import { memo } from "react";

export default memo(function WeatherCard({ current, atmosphere, displayTemp, unit }) {
  return (
    <div className="flex flex-col items-center py-8 animate-fadeIn">
      <img
        src={`https://openweathermap.org/img/wn/${atmosphere.icon}@2x.png`}
        alt={atmosphere.condition}
        className="w-24 h-24 drop-shadow-lg"
      />
      {/* Responsive typography §5.3 */}
      <p className="text-5xl sm:text-6xl lg:text-7xl font-thin text-white mt-2">
        {displayTemp(current.temperature)}°{unit}
      </p>
      <p className="text-lg sm:text-xl text-white/80 capitalize mt-2">{atmosphere.description}</p>
      <p className="text-sm text-white/60 mt-1">
        H: {displayTemp(current.maxTemp)}°{unit} &nbsp;|&nbsp; L: {displayTemp(current.minTemp)}°{unit}
      </p>
    </div>
  );
});
