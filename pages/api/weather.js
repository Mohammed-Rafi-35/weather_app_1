import {
  fetchCurrentWeather,
  fetchForecast,
  fetchCurrentWeatherByCoords,
  fetchForecastByCoords,
} from "../../services/weatherService";
import { msToKmh, metersToKm, degreesToCompass, unixToLocalTime } from "../../utils/converters";
import { formatDateTime, round } from "../../utils/formatters";

export default async function handler(req, res) {
  const { city, lat, lon } = req.query;

  const byCoords = lat && lon;
  const byCity = city && typeof city === "string" && city.trim();

  if (!byCoords && !byCity) {
    return res.status(400).json({ error: "Provide either city or lat/lon parameters" });
  }

  try {
    const [current, forecast] = byCoords
      ? await Promise.all([
          fetchCurrentWeatherByCoords(lat, lon),
          fetchForecastByCoords(lat, lon),
        ])
      : await Promise.all([
          fetchCurrentWeather(city.trim()),
          fetchForecast(city.trim()),
        ]);

    return res.status(200).json(transformData(current, forecast));
  } catch (err) {
    console.error("[weather API]", err.message);
    const status = err.message.toLowerCase().includes("not found") ? 404 : 500;
    return res.status(status).json({ error: err.message });
  }
}

function transformData(current, forecast) {
  const tz = current.timezone;

  return {
    location: {
      city: current.name,
      country: current.sys.country,
      coordinates: { lat: current.coord.lat, lon: current.coord.lon },
      timezone: tz,
    },
    current: {
      temperature: round(current.main.temp),
      feelsLike: round(current.main.feels_like),
      minTemp: round(current.main.temp_min),
      maxTemp: round(current.main.temp_max),
      pressure: current.main.pressure,
      humidity: current.main.humidity,
      visibility: Number(metersToKm(current.visibility ?? 0)),
    },
    atmosphere: {
      condition: current.weather[0].main,
      description: current.weather[0].description,
      icon: current.weather[0].icon,
      cloudiness: current.clouds.all,
    },
    wind: {
      speed: msToKmh(current.wind.speed),
      direction: current.wind.deg ?? 0,
      directionText: degreesToCompass(current.wind.deg ?? 0),
    },
    sun: {
      sunrise: unixToLocalTime(current.sys.sunrise, tz),
      sunset: unixToLocalTime(current.sys.sunset, tz),
    },
    forecast: forecast.list.map((item) => ({
      timestamp: item.dt,
      dateTime: formatDateTime(item.dt, tz),
      temperature: round(item.main.temp),
      feelsLike: round(item.main.feels_like),
      condition: item.weather[0].main,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      humidity: item.main.humidity,
      windSpeed: msToKmh(item.wind.speed),
    })),
  };
}
