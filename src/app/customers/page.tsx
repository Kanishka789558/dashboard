"use client";

import { useState } from "react";

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const customers = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      joined: "2024-08-10",
      status: "Active",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Sarah Williams",
      email: "sarah@example.com",
      joined: "2024-05-22",
      status: "Inactive",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Michael Johnson",
      email: "michael@example.com",
      joined: "2024-07-15",
      status: "Active",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem", background: "#f5f6fa", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "1.5rem" }}>
        👥 Customers
      </h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search customers..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginBottom: "1.5rem",
          width: "100%",
          maxWidth: "300px",
        }}
      />

      {/* Customers Table */}
      <div
        style={{
          background: "white",
          borderRadius: "10px",
          padding: "1rem",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f2f5", textAlign: "left" }}>
              <th style={{ padding: "12px" }}>Customer</th>
              <th style={{ padding: "12px" }}>Email</th>
              <th style={{ padding: "12px" }}>Joined</th>
              <th style={{ padding: "12px" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr
                key={customer.id}
                style={{
                  borderBottom: "1px solid #eee",
                  transition: "background 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f9f9f9")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={{ padding: "12px", display: "flex", alignItems: "center" }}>
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      marginRight: "10px",
                    }}
                  />
                  {customer.name}
                </td>
                <td style={{ padding: "12px", color: "#555" }}>{customer.email}</td>
                <td style={{ padding: "12px", color: "#777" }}>{customer.joined}</td>
                <td style={{ padding: "12px" }}>
                  <span
                    style={{
                      background:
                        customer.status === "Active" ? "#4caf50" : "#f44336",
                      color: "white",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                    }}
                  >
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
