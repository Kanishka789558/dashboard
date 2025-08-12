
// import Image from 'next/Image'
// import MyChart from './components/mycharts';
 
// export default function Page() {
//   return (
//     // ...
//     <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
//       {/* Add Hero Images Here */}
//       <MyChart/>
//       <Image
//         src="/todoapp1.JPG"
//         width={1400}
//         height={760}
//         className="hidden md:block"
//         alt="Screenshots of the dashboard project showing desktop version"
//       />
//       <Image
//         src="/todonew1.JPG"
//         width={1400}
//         height={620}
//         className="block md:hidden"
//         alt="Screenshot of the dashboard project showing mobile version"
//       />
//     </div>
//     //...
//   );
// }






// import Image from 'next/image';
// import MyChart from './components/mycharts';

// export default function Page() {
//   return (
//     <div className="flex flex-col items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
//       {/* Add Hero Images Here */}
//       <MyChart />

//       {/* Image Row */}
//       <div className="flex gap-4 mt-6">
//         <Image
//           src="/todoapp1.JPG"
//           width={700}
//           height={380}
//           alt="Desktop version"
//           className="rounded-lg"
//         />
//         <Image
//           src="/todonew1.JPG"
//           width={700}
//           height={380}
//           alt="Mobile version"
//           className="rounded-lg"
//         />
//       </div>
//     </div>
//   );
// }

// import Image from 'next/image';
// import MyChart from './components/mycharts';

// export default function Page() {
//   return (
//     <div className="flex flex-col items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
//       <MyChart />
//       <div className="flex flex-col md:flex-row gap-4 mt-6">
//         <Image
//           src="/todoapp1.JPG"
//           width={700}
//           height={380}
//           alt="Desktop version"
//           className="rounded-lg"
//         />
//         <Image
//           src="/todonew1.JPG"
//           width={700}
//           height={380}
//           alt="Mobile version"
//           className="rounded-lg"
//         />
//       </div>
//     </div>
//    );
// }

// import Image from 'next/image';
// import MyChart from './components/mycharts';

// export default function Page() {
//   return (
//     <div className="flex flex-col items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
//       <MyChart />

//       {/* Images in left & right layout */}
//       <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-6 w-full">
//         <Image
//           src="/todoapp1.JPG"
//           width={700}
//           height={380}
//           alt="Desktop version"
//           className="rounded-lg object-cover"
//         />
//         <Image
//           src="/todonew1.JPG"
//           width={700}
//           height={380}
//           alt="Mobile version"
//           className="rounded-lg object-cover"
//         />
//       </div>
//     </div>
//   );
// }
import Image from 'next/image';
import MyChart from './components/mycharts';

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
      <MyChart />

      {/* Left & Right Images */}
      <div className="flex justify-between items-center w-full mt-6">
        {/* Left image */}
        <div className="flex-1 flex justify-start">
          <Image
            src="/todoapp1.JPG"
            width={1400}
            height={300}
            alt="Desktop version"
            className="rounded-lg object-cover"
          />
        </div>

        {/* Right image */}
        <div className="flex-1 flex justify-end">
          <Image
            src="/todonew1.JPG"
            width={1400}
            height={300}
            alt="Mobile version"
            className="rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
