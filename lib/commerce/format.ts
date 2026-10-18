import type { Money } from "./types";

/** €140 for whole amounts, €59.50 otherwise. */
export function formatMoney({ amount, currencyCode }: Money) {
  const value = Number(amount);
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}
