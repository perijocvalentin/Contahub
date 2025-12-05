export function formatCurrency(amount, currency = 'USD', locale = undefined) {
  try {
    return new Intl.NumberFormat(locale || undefined, { style: 'currency', currency }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

export function formatDate(iso, locale = undefined) {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat(locale || undefined, { year: 'numeric', month: 'short', day: '2-digit' }).format(d);
  } catch {
    return iso;
  }
}
