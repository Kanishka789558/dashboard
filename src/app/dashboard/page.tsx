// export default function DashboardPage() {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold">📊 Dashboard</h1>
//       <p className="mt-2 text-gray-600">Welcome to your dashboard analytics.</p>
//     </div>
//   );
// }

// "use client";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
// } from "recharts";

// const invoicedData = [
//   { name: "Jan", 2021: 0.5, 2020: 0.45 },
//   { name: "Feb", 2021: 0.55, 2020: 0.78 },
//   { name: "Mar", 2021: 0.6, 2020: 0.5 },
//   { name: "Apr", 2021: 0.3, 2020: 0.2 },
//   { name: "May", 2021: 0.65, 2020: 0.25 },
//   { name: "Jun", 2021: 0.9, 2020: 0.5 },
//   { name: "Jul", 2021: 0.4, 2020: 0.35 },
//   { name: "Aug", 2021: 0.45, 2020: 0.4 },
//   { name: "Sep", 2021: 0.75, 2020: 0.45 },
//   { name: "Oct", 2021: 0.8, 2020: 0.48 },
//   { name: "Nov", 2021: 0.78, 2020: 0.42 },
//   { name: "Dec", 2021: 0.0, 2020: 0.55 },
// ];

// const ordersData = [
//   { name: "Jan", 2021: 0.55, 2020: 0.45 },
//   { name: "Feb", 2021: 0.65, 2020: 0.5 },
//   { name: "Mar", 2021: 0.7, 2020: 0.52 },
//   { name: "Apr", 2021: 0.3, 2020: 0.25 },
//   { name: "May", 2021: 0.75, 2020: 0.45 },
//   { name: "Jun", 2021: 0.9, 2020: 0.5 },
//   { name: "Jul", 2021: 0.65, 2020: 0.58 },
//   { name: "Aug", 2021: 0.55, 2020: 0.6 },
//   { name: "Sep", 2021: 0.85, 2020: 0.65 },
//   { name: "Oct", 2021: 0.78, 2020: 0.7 },
//   { name: "Nov", 2021: 0.68, 2020: 0.72 },
//   { name: "Dec", 2021: 0.65, 2020: 0.68 },
// ];

// const brands = [
//   { name: "Roya", value: 4.5 },
//   { name: "Bjorn 2.0", value: 0.2 },
//   { name: "Wolfsten", value: 1.2 },
//   { name: "Luffe", value: 0.7 },
// ];

// export default function DashboardPage() {
//   return (
//     <div className="p-6 bg-[#141933] text-white min-h-screen">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
//         {/* Invoiced */}
//         <div className="bg-[#1f2547] p-4 rounded-xl shadow-lg">
//           <h2 className="text-lg font-bold mb-2">Invoiced</h2>
//           <p className="text-3xl font-bold">$6.7M <span className="text-sm">YTD</span></p>
//           <ResponsiveContainer width="100%" height={200}>
//             <BarChart data={invoicedData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#444" />
//               <XAxis dataKey="name" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey="2021" fill="#00d4ff" />
//               <Bar dataKey="2020" fill="#facc15" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* By Brand */}
//         <div className="bg-[#1f2547] p-4 rounded-xl shadow-lg">
//           <h2 className="text-lg font-bold mb-4">By Brand</h2>
//           {brands.map((brand, index) => (
//             <div key={index} className="mb-4">
//               <div className="flex justify-between text-sm">
//                 <span>{brand.name}</span>
//                 <span>${brand.value}M</span>
//               </div>
//               <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
//                 <div
//                   className="bg-cyan-400 h-2 rounded-full"
//                   style={{ width: `${(brand.value / 4.5) * 100}%` }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Orders */}
//         <div className="bg-[#1f2547] p-4 rounded-xl shadow-lg">
//           <h2 className="text-lg font-bold mb-2">Orders</h2>
//           <p className="text-3xl font-bold">$7.1M <span className="text-sm">YTD</span></p>
//           <ResponsiveContainer width="100%" height={200}>
//             <BarChart data={ordersData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#444" />
//               <XAxis dataKey="name" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey="2021" fill="#00d4ff" />
//               <Bar dataKey="2020" fill="#facc15" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Metrics */}
//         <div className="bg-[#1f2547] p-4 rounded-xl shadow-lg grid grid-cols-2 gap-4">
//           <div>
//             <p className="text-lg font-bold">Opps at 90%</p>
//             <p className="text-2xl font-bold">23</p>
//             <p className="text-cyan-400">$264K</p>
//           </div>
//           <div>
//             <p className="text-lg font-bold">Opps Created This Month</p>
//             <p className="text-2xl font-bold">256</p>
//             <p className="text-cyan-400">$3.7M</p>
//           </div>
//           <div>
//             <p className="text-lg font-bold">Opps Created This Year</p>
//             <p className="text-2xl font-bold">1,781</p>
//             <p className="text-cyan-400">$26M</p>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }


// src/app/dashboard/page.tsx
'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart,
  Bar, } from 'recharts';

const data = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
];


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
export default function DashboardPage() {
  return (
    <>
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="pv" stroke="#8884d8" />
          <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </div>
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
    </>
  );
}
