import { memo } from "react";

export default memo(function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex justify-center py-10">
      <div className="bg-red-500/20 backdrop-blur-md border border-red-400/30 text-red-200 rounded-2xl px-6 py-5 text-center max-w-sm space-y-3 shadow-lg">
        <p className="font-semibold text-lg">Something went wrong</p>
        <p className="text-sm capitalize text-red-300">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-5 py-2 bg-red-500/30 hover:bg-red-500/50 border border-red-400/40 text-red-100 rounded-xl text-sm font-medium transition-all duration-300"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
});
