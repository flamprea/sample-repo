export function formatMoney(cents: number, currency = "USD"): string {
  if (currency === "JPY") return `${cents} ${currency}`;
  return `${(cents / 100).toFixed(2)} ${currency}`;
}

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env: ${name}`);
  return v;
}
