
// import './globals.css';

// import { inter } from '@/app/ui/fonts';


 
// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={`${inter.className} antialiased`}>{children}</body>
//     </html>
//   );
// }

import './globals.css';
import type { ReactNode } from 'react';
import { inter } from '@/app/ui/fonts';
import Sidebar from './ui/Sidebar';
import Navbar from './ui/Navbar';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1 }}>
          <Navbar />
          <main style={{ padding: '1rem' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

// import "./globals.css";
// import Sidebar from "./ui/Sidebar";
// import Navbar from "./ui/Navbar";

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         <div className="flex">
//           <Sidebar />
//           <div className="flex-1">
//             <Navbar />
//             <main className="p-4">{children}</main>
//           </div>
//         </div>
//       </body>
//     </html>
//   );
// }
