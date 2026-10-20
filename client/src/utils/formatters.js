/**
 * توابع کمکی فرمت‌بندی داده‌ها برای فرانت‌اند
 */

/**
 * فرمت‌بندی قیمت به تومان با جداکننده ارقام
 * @param {number|string} price 
 * @returns {string}
 */
export function formatPrice(price) {
  if (price === null || price === undefined || isNaN(Number(price))) {
    return "۰";
  }
  return Number(price).toLocaleString("fa-IR");
}

/**
 * تبدیل ارقام انگلیسی به فارسی
 * @param {string|number} str 
 * @returns {string}
 */
export function toPersianDigits(str) {
  if (str === null || str === undefined) return "";
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(str).replace(/[0-9]/g, (w) => persianDigits[+w]);
}

/**
 * فرمت‌بندی شماره تلفن ایران (مثال: 0912 345 6789)
 * @param {string} phone 
 * @returns {string}
 */
export function formatPhone(phone) {
  if (!phone) return "";
  const cleaned = String(phone).replace(/\D/g, "");
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
}
