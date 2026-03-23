import { useState, memo } from "react";

export default memo(function SearchBar({ onSearch, onGeolocate }) {
  const [input, setInput] = useState("");

  function handleSearch() {
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center px-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter city name..."
        className="w-full sm:max-w-sm px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-white/60 outline-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
      />
      <button
        onClick={handleSearch}
        className="px-6 py-2 rounded-xl bg-secondary hover:bg-blue-600 text-white font-medium transition-all duration-300"
      >
        Search
      </button>
      <button
        onClick={onGeolocate}
        aria-label="Use my current location"
        className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
        </svg>
        My Location
      </button>
    </div>
  );
});
