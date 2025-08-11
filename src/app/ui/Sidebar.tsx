import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside
      style={{
        width: '200px',
        background: '#f1f3f5',
        padding: '1rem',
        borderRight: '1px solid #ddd',
        minHeight: '100vh',
      }}
    >
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Menu</h2>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/">🏠 Home</Link>
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/dashboard">📊 Dashboard</Link>
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/invoices">🧾 Invoices</Link>
          </li>
          <li>
            <Link href="/customers">👥 Customers</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
