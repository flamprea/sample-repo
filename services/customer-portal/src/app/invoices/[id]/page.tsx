import { formatMoney } from "@acme/ts-common";

// In production this uses @acme/generated-billing-api BillingApiClient
const MOCK = { id: "demo", amount_cents: 4200, currency: "USD", status: "open" };

export default function InvoicePage({ params }: { params: { id: string } }) {
  return (
    <main style={{ padding: 24 }}>
      <h1>Invoice {params.id}</h1>
      <p>Amount: {formatMoney(MOCK.amount_cents, MOCK.currency)}</p>
      <p>Status: {MOCK.status}</p>
    </main>
  );
}
