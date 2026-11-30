export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatBudgetRange(amount: number): string {
  const low = Math.round(amount * 0.8);
  const high = Math.round(amount * 1.2);
  return `${formatRupiah(low)} - ${formatRupiah(high)}`;
}
