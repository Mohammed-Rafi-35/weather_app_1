const BASE_URL = process.env.NEXT_PUBLIC_OW_BASE_URL || "https://api.openweathermap.org/data/2.5";
const API_KEY = process.env.OPENWEATHER_API_KEY;

async function owFetch(url) {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "OpenWeather API error");
  return data;
}

export async function fetchCurrentWeather(city) {
  return owFetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
}

export async function fetchForecast(city) {
  return owFetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
}

export async function fetchCurrentWeatherByCoords(lat, lon) {
  return owFetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
}

export async function fetchForecastByCoords(lat, lon) {
  return owFetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
}
