/**
 * Format a Unix timestamp + timezone offset into a readable date-time string
 * @param {number} unix
 * @param {number} timezoneOffset - in seconds
 * @returns {string} e.g. "Mon, 12 Jun 15:00"
 */
export function formatDateTime(unix, timezoneOffset) {
  const date = new Date((unix + timezoneOffset) * 1000);
  return date.toUTCString().slice(0, 16);
}

/**
 * Round a number to one decimal place
 * @param {number} value
 * @returns {number}
 */
export function round(value) {
  return Math.round(value * 10) / 10;
}
