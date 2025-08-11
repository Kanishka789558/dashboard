export default function Navbar() {
  return (
    <nav
      style={{
        background: '#f8f9fa',
        padding: '1rem',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <h1 style={{ margin: 0, fontSize: '1.2rem' }}>Dashboard</h1>
      <div>
        <button style={{ marginRight: '1rem' }}>Settings</button>
        <button>Logout</button>
      </div>
    </nav>
  );
}
