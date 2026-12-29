const amountFormatter = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 0,
});

/** 200000 -> "200 000" (groups are joined with non-breaking spaces). */
export function formatAmount(value: number): string {
  return amountFormatter.format(Math.round(value)).replace(/\s/g, '\u00A0');
}

/** 200000 -> "200 000 ₽" */
export function formatMoney(value: number): string {
  return `${formatAmount(value)}\u00A0₽`;
}

/** 15 -> "15%", 12.5 -> "12,5%" */
export function formatRate(rate: number): string {
  const rounded = Math.round(rate * 100) / 100;
  return `${String(rounded).replace('.', ',')}%`;
}

/** "6 month", "12 months" — used by the term select and summary. */
export function formatTermOption(term: number): string {
  return term === 6 ? '6 month' : `${term} months`;
}

/** "For 24 months" — used by the offer cards. */
export function formatTermForOffer(term: number): string {
  return `For ${term} months`;
}

/** Returns YYYY-MM-DD for the date input max attribute (18+ years ago). */
export function getMaxBirthdate(now: Date = new Date(), minAge = 18): string {
  const date = new Date(now.getFullYear() - minAge, now.getMonth(), now.getDate());
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}
