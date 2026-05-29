import Link from "next/link";

export default function DashboardPage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Acme Billing Portal</h1>
      <p>Sample dashboard for interview exercise.</p>
      <ul>
        <li>
          <Link href="/invoices/demo-invoice-1">View sample invoice</Link>
        </li>
      </ul>
    </main>
  );
}
