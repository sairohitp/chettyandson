export const formatNumber = (n: number, decimals = 2) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Fund prices in their own currency: $ for US funds, ₹ for Indian schemes. */
export const formatMoney = (currency: "USD" | "INR", n: number, decimals = 2) =>
  `${currency === "USD" ? "$" : "₹"}${n.toLocaleString(currency === "USD" ? "en-US" : "en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

/** Company figures are held in ₹ crore and shown with Indian digit grouping. */
export const formatCrore = (n: number) => n.toLocaleString("en-IN");

export const formatSigned = (n: number, decimals = 2) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${formatNumber(Math.abs(n), decimals)}`;

export const formatPercent = (n: number, decimals = 2) => `${formatSigned(n, decimals)}%`;

/** ISO date (YYYY-MM-DD) to "November 30, 2026". */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const formatShortDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Roman numerals for the founding year under the wordmark, e.g. 1970 to MCMLXX. */
export function toRoman(n: number) {
  const table: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [value, numeral] of table) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}
