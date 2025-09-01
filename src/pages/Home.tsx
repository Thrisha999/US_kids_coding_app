
// // import { useNavigate } from "react-router-dom";
// // import FoxImg from "../assets/Fox.png";
// // import ElephantImg from "../assets/elephant.png";
// // import BgImg from "../assets/animal-kingdom-bg.png";

// // export default function Home() {
// //   const navigate = useNavigate();

// //   return (
// //     <div
// //       className="relative min-h-screen w-full bg-cover bg-center flex flex-col justify-between"
// //       style={{ backgroundImage: `url(${BgImg})` }}
// //     >
// //       {/* Overlay */}
// //       <div className="absolute inset-0 bg-black/20"></div>

// //       {/* Cards Row */}
// //       <div className="relative z-10 flex flex-1 items-center justify-between px-24">
        
// //         {/* Fox Card (Left) */}
// //         <div
// //           onClick={() => navigate("/coding")}
// //           className="cursor-pointer bg-white rounded-2xl shadow-2xl p-8 w-80 flex flex-col items-center transition-transform duration-300 hover:scale-105"
// //         >
// //           <img src={FoxImg} alt="Fox" className="h-52 object-contain mb-6" />
// //           <button className="mt-auto bg-[#00b359] text-white px-6 py-3 rounded-lg font-bold w-full text-lg shadow-md hover:bg-[#00994d] transition">
// //             Let’s Code!
// //           </button>
// //         </div>

// //         {/* Elephant Card (Right) */}
// //         <div
// //           onClick={() => navigate("/play")}
// //           className="cursor-pointer bg-white rounded-2xl shadow-2xl p-8 w-80 flex flex-col items-center transition-transform duration-300 hover:scale-105"
// //         >
// //           <img src={ElephantImg} alt="Elephant" className="h-52 object-contain mb-6" />
// //           <button className="mt-auto bg-[#00b359] text-white px-6 py-3 rounded-lg font-bold w-full text-lg shadow-md hover:bg-[#00994d] transition">
// //             Play & Learn!
// //           </button>
// //         </div>
// //       </div>

// //       {/* Footer */}
// //       <footer className="relative z-10 bg-[#00b359] text-white py-4 text-center">
// //         <div className="flex justify-center space-x-8 text-sm">
// //           <a href="#" className="hover:underline">Company</a>
// //           <a href="#" className="hover:underline">Support</a>
// //           <a href="#" className="hover:underline">Legal</a>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// import { useNavigate } from "react-router-dom";
// import FoxImg from "../assets/Fox.png";
// import ElephantImg from "../assets/elephant.png";
// import BgImg from "../assets/animal-kingdom-bg.png";

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="relative min-h-screen w-full bg-cover bg-center flex flex-col justify-between"
//       style={{ backgroundImage: `url(${BgImg})` }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/20"></div>

//       {/* Cards Row (bottom aligned above footer) */}
//       <div className="relative z-10 flex justify-between items-end px-24 pb-8 flex-1">
        
//         {/* Fox Card (Left) */}
//         <div
//           onClick={() => navigate("/coding")}
//           className="cursor-pointer bg-white rounded-2xl shadow-xl p-6 w-64 flex flex-col items-center transition-transform duration-300 hover:scale-105"
//         >
//           <img src={FoxImg} alt="Fox" className="h-40 object-contain mb-4" />
//           <button className="mt-auto bg-[#00b359] text-white px-4 py-2 rounded-lg font-bold w-full text-base shadow-md hover:bg-[#00994d] transition">
//             Let’s Code!
//           </button>
//         </div>

//         {/* Elephant Card (Right) */}
//         <div
//           onClick={() => navigate("/play")}
//           className="cursor-pointer bg-white rounded-2xl shadow-xl p-6 w-64 flex flex-col items-center transition-transform duration-300 hover:scale-105"
//         >
//           <img src={ElephantImg} alt="Elephant" className="h-40 object-contain mb-4" />
//           <button className="mt-auto bg-[#00b359] text-white px-4 py-2 rounded-lg font-bold w-full text-base shadow-md hover:bg-[#00994d] transition">
//             Play & Learn!
//           </button>
//         </div>
//       </div>

//       {/* Footer */}
    
//       {/* <footer className="relative z-10 bg-[#00b359] text-white py-4 text-center">
//       <div className="flex justify-center space-x-8 text-sm">
//       <a href="#" className="text-white hover:underline">Company</a>
//       <a href="#" className="text-white hover:underline">Support</a>
//       <a href="#" className="text-white hover:underline">Legal</a>
//       </div>
//       </footer> */}
//       <footer className="relative z-10 bg-[#00b359] text-white py-4 text-center">
//       <div className="flex justify-center space-x-8 text-sm">
//         <a href="#" className="text-white hover:text-gray-200">Company</a>
//         <a href="#" className="text-white hover:text-gray-200">Support</a>
//         <a href="#" className="text-white hover:text-gray-200">Legal</a>
//       </div>
//       </footer>



//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";
// import FoxImg from "../assets/Fox.png";
// import ElephantImg from "../assets/elephant.png";
// import BgImg from "../assets/animal-kingdom-bg.png";

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="flex flex-col min-h-screen w-full"
//       style={{
//         backgroundImage: `url(${BgImg})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/20 z-0"></div>

//       {/* Main content (cards above footer) */}
//       <div className="relative z-10 flex flex-1 justify-between items-end px-24 pb-20">
//         {/* Fox Card */}
//         <div
//           onClick={() => navigate("/coding")}
//           className="cursor-pointer bg-white rounded-2xl shadow-xl p-6 w-64 flex flex-col items-center transition-transform duration-300 hover:scale-105"
//         >
//           <img src={FoxImg} alt="Fox" className="h-40 object-contain mb-4" />
//           <button className="mt-auto bg-[#00b359] text-white px-4 py-2 rounded-lg font-bold w-full text-base shadow-md hover:bg-[#00994d] transition">
//             Let’s Code!
//           </button>
//         </div>

//         {/* Elephant Card */}
//         <div
//           onClick={() => navigate("/play")}
//           className="cursor-pointer bg-white rounded-2xl shadow-xl p-6 w-64 flex flex-col items-center transition-transform duration-300 hover:scale-105"
//         >
//           <img src={ElephantImg} alt="Elephant" className="h-40 object-contain mb-4" />
//           <button className="mt-auto bg-[#00b359] text-white px-4 py-2 rounded-lg font-bold w-full text-base shadow-md hover:bg-[#00994d] transition">
//             Play & Learn!
//           </button>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="relative z-10 bg-[#00b359] text-white py-4 text-center">
//         <div className="flex justify-center space-x-8 text-sm">
//           <a href="#" className="text-white hover:text-gray-200">Company</a>
//           <a href="#" className="text-white hover:text-gray-200">Support</a>
//           <a href="#" className="text-white hover:text-gray-200">Legal</a>
//         </div>
//       </footer>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";
import FoxImg from "../assets/Fox.png";
import ElephantImg from "../assets/elephant.png";
import BgImg from "../assets/animal-kingdom-bg.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="relative flex flex-col flex-1 w-screen h-screen"
      style={{
        backgroundImage: `url(${BgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Cards Row */}
      <div className="relative z-10 flex justify-between items-end px-24 pb-16 flex-1">
        {/* Fox Card */}
        <div
        onClick={() => navigate("/coding")}
        className="cursor-pointer bg-white rounded-xl shadow-lg p-4 w-52 flex flex-col items-center transition-transform duration-300 hover:scale-105"
>
        <img src={FoxImg} alt="Fox" className="h-32 object-contain mb-3" />
        <button className="mt-auto bg-[#00b359] text-white px-3 py-2 rounded-md font-semibold w-full text-sm shadow hover:bg-[#00994d] transition">
          Let’s Code!
        </button>
        </div>


        {/* Elephant Card */}
        <div
        onClick={() => navigate("/play")}
        className="cursor-pointer bg-white rounded-xl shadow-lg p-4 w-52 flex flex-col items-center transition-transform duration-300 hover:scale-105"
>
        <img src={ElephantImg} alt="Elephant" className="h-32 object-contain mb-3" />
        <button className="mt-auto bg-[#00b359] text-white px-3 py-2 rounded-md font-semibold w-full text-sm shadow hover:bg-[#00994d] transition">
         Play & Learn!
        </button>
        </div>

      </div>
    </div>
  );
}

