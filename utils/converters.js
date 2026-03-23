/**
 * Convert wind speed from m/s to km/h
 * @param {number} ms
 * @returns {number}
 */
export function msToKmh(ms) {
  return Math.round(ms * 3.6);
}

/**
 * Convert visibility from meters to kilometers
 * @param {number} meters
 * @returns {number}
 */
export function metersToKm(meters) {
  return (meters / 1000).toFixed(1);
}

/**
 * Convert wind degrees to compass direction text
 * @param {number} deg
 * @returns {string}
 */
export function degreesToCompass(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

/**
 * Convert Unix timestamp + timezone offset to local time string
 * @param {number} unix - Unix timestamp in seconds
 * @param {number} timezoneOffset - Offset in seconds
 * @returns {string}
 */
export function unixToLocalTime(unix, timezoneOffset) {
  const date = new Date((unix + timezoneOffset) * 1000);
  const hours = date.getUTCHours().toString().padStart(2, "0");
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}
