export function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("ro-RO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " lei";
}
