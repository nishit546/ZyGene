/**
 * Universal Date Utilities for ZyGENE
 */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

/**
 * Format a Date object or ISO string to standard database format 'YYYY-MM-DD'.
 */
export function formatDbDate(date) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "";
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Format a Date object or ISO string to user-friendly display format 'DD Mon YYYY'.
 */
export function formatDisplayDate(date) {
  if (!date) return "Not set";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return String(date);
  const day = d.getDate();
  const month = MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Returns today's date formatted as 'YYYY-MM-DD'.
 */
export function getTodayDbDate() {
  return formatDbDate(new Date());
}

/**
 * Check if a date string is past or future.
 */
export function isPastDate(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  return d < new Date();
}

export default {
  formatDbDate,
  formatDisplayDate,
  getTodayDbDate,
  isPastDate,
};
