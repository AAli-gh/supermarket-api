export function toPersianDigits(num) {
  if (num === null || num === undefined) return '';
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().replace(/\d/g, (x) => farsiDigits[parseInt(x)]);
}

export function formatPrice(amount) {
  if (amount === null || amount === undefined) return '۰ تومان';
  const formatted = Number(amount).toLocaleString('fa-IR');
  return `${formatted} تومان`;
}

export function calculateDiscountedPrice(price, discount) {
  if (!discount || discount <= 0) return price;
  const discounted = price - Math.round((price * discount) / 100);
  return discounted;
}
