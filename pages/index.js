import { useState, useEffect, useCallback, useRef } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import InfoCard from "../components/InfoCard";
import WindCard from "../components/WindCard";
import SunCard from "../components/SunCard";
import ForecastSection from "../components/ForecastSection";
import SkeletonLoader from "../components/SkeletonLoader";
import ErrorMessage from "../components/ErrorMessage";

const BG_MAP = {
  Thunderstorm: "from-gray-900 via-gray-800 to-slate-900",
  Drizzle:      "from-slate-700 via-slate-600 to-blue-900",
  Rain:         "from-slate-800 via-blue-900 to-gray-900",
  Snow:         "from-blue-100 via-blue-200 to-slate-300",
  Clear:        "from-sky-400 via-blue-500 to-indigo-600",
  Clouds:       "from-slate-600 via-slate-500 to-blue-800",
  Mist:         "from-gray-500 via-gray-400 to-slate-600",
  Fog:          "from-gray-500 via-gray-400 to-slate-600",
  Haze:         "from-yellow-700 via-orange-600 to-amber-800",
  default:      "from-blue-900 via-blue-800 to-indigo-900",
};

function toFahrenheit(c) {
  return Math.round((c * 9) / 5 + 32);
}

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [unit, setUnit]       = useState("C");
  const [isDark, setIsDark]   = useState(true);
  const [lastQuery, setLastQuery] = useState(null);

  const lastCityRef = useRef(null);

  // Persist dark mode preference (§10.3)
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved ? saved === "dark" : true;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function toggleTheme() {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }

  function toggleUnit() {
    setUnit((u) => (u === "C" ? "F" : "C"));
  }

  const displayTemp = useCallback(
    (celsius) => (unit === "C" ? celsius : toFahrenheit(celsius)),
    [unit]
  );

  async function fetchWeather(params) {
    setLoading(true);
    setError(null);

    try {
      const query = new URLSearchParams(params).toString();
      const res   = await fetch(`/api/weather?${query}`);
      const data  = await res.json();

      if (!res.ok) throw new Error(data.error || "Unable to fetch data");

      setWeather(data);
      localStorage.setItem("cachedWeather", JSON.stringify(data));
    } catch (err) {
      const cached = localStorage.getItem("cachedWeather");
      if (cached) setWeather(JSON.parse(cached));
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Rate control — skip duplicate city calls
  const handleSearch = useCallback(
    (city) => {
      if (city === lastCityRef.current && weather) return;
      lastCityRef.current = city;
      const q = { city };
      setLastQuery(q);
      fetchWeather(q);
    },
    [weather]
  );

  // Geolocation — only triggered by button press (not auto on mount)
  function handleGeolocate() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const q = { lat: coords.latitude, lon: coords.longitude };
        setLastQuery(q);
        fetchWeather(q);
      },
      () => setError("Unable to retrieve your location")
    );
  }

  function handleRetry() {
    if (lastQuery) fetchWeather(lastQuery);
  }

  const condition = weather?.atmosphere?.condition;
  const bg = BG_MAP[condition] || BG_MAP.default;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bg} transition-all duration-700`}>
      {/* Responsive page container §4.1 */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-12 pb-10">
        <Header
          city={weather?.location.city}
          country={weather?.location.country}
          isDark={isDark}
          onThemeToggle={toggleTheme}
          unit={unit}
          onUnitToggle={toggleUnit}
        />

        <SearchBar onSearch={handleSearch} onGeolocate={handleGeolocate} />

        {loading && <SkeletonLoader />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {weather && !loading && (
          <div className="animate-fadeIn">
            <WeatherCard
              current={weather.current}
              atmosphere={weather.atmosphere}
              displayTemp={displayTemp}
              unit={unit}
            />

            {/* Data Grid — responsive §4.2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
              <InfoCard
                label="Feels Like"
                value={`${displayTemp(weather.current.feelsLike)}°${unit}`}
                tooltip="Perceived temperature based on humidity and wind speed"
              />
              <InfoCard label="Humidity"   value={weather.current.humidity}       unit="%" />
              <WindCard wind={weather.wind} />
              <InfoCard label="Pressure"   value={weather.current.pressure}       unit="hPa" />
              <InfoCard label="Visibility" value={weather.current.visibility}     unit="km" />
              <InfoCard label="Cloudiness" value={weather.atmosphere.cloudiness}  unit="%" />
            </div>

            <div className="mt-3">
              <SunCard sun={weather.sun} />
            </div>

            <ForecastSection
              forecast={weather.forecast}
              displayTemp={displayTemp}
              unit={unit}
            />
          </div>
        )}
      </div>
    </div>
  );
}
