export function isValidWhatsAppNumber(value: string | undefined): value is string {
  return typeof value === "string" && /^55[1-9][0-9][2-9][0-9]{7,8}$/.test(value);
}

export function makeWhatsAppLink(number: string | undefined, message: string) {
  if (!isValidWhatsAppNumber(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}