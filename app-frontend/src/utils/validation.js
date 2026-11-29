/**
 * Input Validation Utilities for ZyGENE
 */

export function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

export function isValidPhone(phone) {
  if (!phone || typeof phone !== "string") return false;
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, "");
  return cleaned.length >= 7 && cleaned.length <= 15 && /^\d+$/.test(cleaned);
}

export function isNonEmptyString(val) {
  return typeof val === "string" && val.trim().length > 0;
}

export function isPositiveNumber(val) {
  const num = Number(val);
  return !isNaN(num) && num > 0;
}

export default {
  isValidEmail,
  isValidPhone,
  isNonEmptyString,
  isPositiveNumber,
};
