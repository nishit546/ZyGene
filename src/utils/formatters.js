/**
 * Numeric and Agricultural Value Formatters
 */

export function formatArea(value, unit = "acres") {
  if (value === null || value === undefined || value === "") return "N/A";
  const num = Number(value);
  return isNaN(num) ? `${value} ${unit}` : `${num.toLocaleString()} ${unit}`;
}

export function formatWeight(value, unit = "kg") {
  if (value === null || value === undefined || value === "") return "N/A";
  const num = Number(value);
  return isNaN(num) ? `${value} ${unit}` : `${num.toLocaleString()} ${unit}`;
}

export function formatNumber(value, decimals = 0) {
  if (value === null || value === undefined || value === "") return "0";
  const num = Number(value);
  return isNaN(num) ? String(value) : num.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default {
  formatArea,
  formatWeight,
  formatNumber,
};
