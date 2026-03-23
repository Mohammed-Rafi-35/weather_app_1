import { memo } from "react";

export default memo(function ForecastCard({ item, displayTemp, unit }) {
  return (
    <div className="card transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl flex flex-col items-center gap-1 min-w-[110px]">
      <p className="text-white/60 text-xs text-center">{item.dateTime}</p>
      <img
        src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
        alt={item.condition}
        className="w-12 h-12"
      />
      <p className="text-white font-semibold">
        {displayTemp(item.temperature)}°{unit}
      </p>
      <p className="text-white/60 text-xs capitalize text-center">{item.description}</p>
    </div>
  );
});
