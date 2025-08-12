"use client";

import { useState } from "react";
import {
    LineChart, Line,
    Legend, 
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function InvoicesPage() {
  const [invoices] = useState([
    { id: "INV-001", client: "John Doe", amount: 1200, status: "Paid", date: "2025-08-01" },
    { id: "INV-002", client: "Jane Smith", amount: 950, status: "Pending", date: "2025-08-05" },
    { id: "INV-003", client: "Acme Corp", amount: 2000, status: "Overdue", date: "2025-08-08" },
    { id: "INV-004", client: "Tech Solutions", amount: 1750, status: "Paid", date: "2025-08-10" },
  ]);

  const revenueData = [
    { month: "Jan", revenue: 3200 },
    { month: "Feb", revenue: 2800 },
    { month: "Mar", revenue: 3500 },
    { month: "Apr", revenue: 4000 },
    { month: "May", revenue: 3700 },
    { month: "Jun", revenue: 4200 },
    { month: "Jul", revenue: 3900 },
    { month: "Aug", revenue: 4500 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">📄 Invoices</h1>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
            ➕ New Invoice
          </button>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4">📊 Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Invoice Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4">💰 Recent Invoices</h2>
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Invoice ID</th>
                <th className="p-3">Client</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{inv.id}</td>
                  <td className="p-3">{inv.client}</td>
                  <td className="p-3">${inv.amount}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        inv.status === "Paid"
                          ? "bg-green-100 text-green-600"
                          : inv.status === "Pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3">{inv.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4">📊 Monthly Revenue</h2>
            <ResponsiveContainer>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="pv" stroke="#8884d8" />
                  <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
                </LineChart>
            </ResponsiveContainer>
        </div >    */}
           <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-lg font-semibold mb-4">📈 Revenue Growth</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
            </div>


      </div>


    </div>
  );
}
