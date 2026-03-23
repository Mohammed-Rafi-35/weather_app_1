import { memo } from "react";

export default memo(function InfoCard({ label, value, unit, tooltip }) {
  return (
    <div className="card relative group transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl flex flex-col items-center gap-1">
      <p className="text-white/60 text-xs uppercase tracking-widest">{label}</p>
      <p className="text-white text-2xl font-semibold">
        {value}
        {unit && <span className="text-sm font-normal ml-1">{unit}</span>}
      </p>
      {tooltip && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-44 bg-gray-900 text-white text-xs rounded-xl px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center shadow-lg">
          {tooltip}
        </div>
      )}
    </div>
  );
});
