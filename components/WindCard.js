import { memo } from "react";

export default memo(function WindCard({ wind }) {
  return (
    <div className="card transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl flex flex-col items-center gap-1">
      <p className="text-white/60 text-xs uppercase tracking-widest">Wind</p>
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
        style={{ transform: `rotate(${wind.direction}deg)`, transition: "transform 0.5s ease" }}
        aria-label={`Wind direction ${wind.directionText}`}
      >
        <path d="M12 2L7 12h4v8l2 2 2-2v-8h4L12 2z" />
      </svg>
      <p className="text-white text-2xl font-semibold">
        {wind.speed}
        <span className="text-sm font-normal ml-1">km/h</span>
      </p>
      <p className="text-white/60 text-sm">{wind.directionText}</p>
    </div>
  );
});
