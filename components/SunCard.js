import { memo } from "react";

export default memo(function SunCard({ sun }) {
  return (
    <div className="card transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl flex justify-around items-center">
      <div className="flex flex-col items-center gap-1">
        <p className="text-white/60 text-xs uppercase tracking-widest">Sunrise</p>
        <p className="text-white text-xl font-semibold">🌅 {sun.sunrise}</p>
      </div>
      <div className="w-px h-10 bg-white/20" />
      <div className="flex flex-col items-center gap-1">
        <p className="text-white/60 text-xs uppercase tracking-widest">Sunset</p>
        <p className="text-white text-xl font-semibold">🌇 {sun.sunset}</p>
      </div>
    </div>
  );
});
