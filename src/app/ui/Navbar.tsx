// export default function Navbar() {
//   return (
//     <nav
//       style={{
//         background: '#f8f9fa',
//         padding: '1rem',
//         borderBottom: '1px solid #ddd',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//       }}
//     >
//       <h1 style={{ margin: 0, fontSize: '1.2rem' }}>Dashboard</h1>
//       <div>
//         <button style={{ marginRight: '1rem' }}>Settings</button>
//         <button>Logout</button>
//       </div>
//     </nav>
//   );
// }

// "use client";
// import Link from "next/link";

//  export default function Navbar() {
//    return (
//        <nav
//         style={{
//          background: '#f8f9fa',
//          padding: '1rem',
//          borderBottom: '1px solid #ddd',
//          display: 'flex',
//          alignItems: 'center',
//          justifyContent: 'space-between'
//         }}
//         >
//         <div className="flex justify-between items-center p-4 bg-gray-100 border-b">
//           <h1 className="text-lg font-semibold">Dashboard</h1>
//           <div>
//             <Link href="/settings" className="bg-cyan-400 px-4 py-2 rounded text-white hover:bg-cyan-500">
//            ⚙️ Settings
//             </Link>
//             <Link href="/logout" className="ml-3 bg-red-500 px-4 py-2 rounded text-white hover:bg-red-600">
//            🚪 Logout
//              </Link>
//           </div>
//         </div>
//      <nav/>
//     );
// }




// "use client";
// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <nav
//       style={{
//         background: "#313a44ff",
//         padding: "1rem",
//         borderBottom: "1px solid #ddd",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//       }}
//     >
//       <div className="flex justify-between items-center w-full">
//         <h1 className="text-lg font-semibold text-white">Dashboard</h1>
//         <div>
//           <Link
//             href="/settings"
//             className="bg-cyan-400 px-4 py-2 rounded text-white hover:bg-cyan-500"
//           >
//             ⚙️ Settings
//           </Link>
//           <Link
//             href="/logout"
//             className="ml-3 bg-red-500 px-4 py-2 rounded text-white hover:bg-red-600"
//           >
//             🚪 Logout
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }


"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#313a44ff",
        padding: "1rem",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div className="flex justify-between items-center w-full">
        <h1 className="text-lg font-semibold text-white" style={{ color: "white" }}>Dashboard</h1>
        <div>
          <Link
            href="/settings"
            className="bg-cyan-400 px-4 py-2 rounded text-white hover:bg-cyan-500"
            style={{ color: "white" }} // Ensures text stays white
          >
            ⚙️ Settings
          </Link>
          <Link
            href="/logout"
            className="ml-3 bg-red-500 px-4 py-2 rounded text-white hover:bg-red-600"
            style={{ color: "white" }} // Ensures text stays white
          >
            🚪 Logout
          </Link>
        </div>
      </div>
    </nav>
  );
}
