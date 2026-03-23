import { memo } from "react";
import ForecastCard from "./ForecastCard";

export default memo(function ForecastSection({ forecast, displayTemp, unit }) {
  return (
    <div className="mt-4">
      <p className="text-white/60 text-xs uppercase tracking-widest mb-3 px-1">5-Day Forecast</p>
      {/* Mobile: horizontal scroll §4.3 | Desktop: grid */}
      <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide lg:grid lg:grid-cols-5 lg:overflow-visible">
        {forecast.slice(0, 10).map((item) => (
          <ForecastCard key={item.timestamp} item={item} displayTemp={displayTemp} unit={unit} />
        ))}
      </div>
    </div>
  );
});
