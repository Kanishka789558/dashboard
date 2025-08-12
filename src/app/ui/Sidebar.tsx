import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside
      style={{
        width: '200px',
        background: '#8a849fff',
        padding: '1rem',
        borderRight: '1px solid #ddd',
        minHeight: '100vh',
      }}
    >
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' , color: "white" }}>Menu</h2>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/" style={{ color: "white" }}>🏠 Home</Link>
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/dashboard" style={{ color: "white" }}>📊 Dashboard</Link>
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/invoices" style={{ color: "white" }}>🧾 Invoices</Link>
          </li>
          <li>
            <Link href="/customers" style={{ color: "white" }}>👥 Customers</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

// "use client";
// import Link from "next/link";

// export default function Sidebar() {
//   return (
//     <div className="w-56 bg-gradient-to-b from-[#1b1f38] to-[#2d2f50] text-white min-h-screen p-4">
//       <h2 className="text-xl font-bold text-center text-cyan-400 mb-6">Menu</h2>

//       <Link href="/" className="block py-2 px-3 rounded hover:bg-cyan-400 hover:text-black">
//         🏠 Home
//       </Link>
//       <Link href="/dashboard" className="block py-2 px-3 rounded hover:bg-cyan-400 hover:text-black">
//         📊 Dashboard
//       </Link>
//       <Link href="/invoices" className="block py-2 px-3 rounded hover:bg-cyan-400 hover:text-black">
//         🧾 Invoices
//       </Link>
//       <Link href="/customers" className="block py-2 px-3 rounded hover:bg-cyan-400 hover:text-black">
//         👥 Customers
//       </Link>
//       <Link href="/settings" className="block py-2 px-3 rounded hover:bg-cyan-400 hover:text-black">
//         ⚙️ Settings
//       </Link>
//       <Link href="/logout" className="block py-2 px-3 rounded text-red-400 hover:bg-red-500 hover:text-white">
//         🚪 Logout
//       </Link>
//     </div>
//   );
// }
