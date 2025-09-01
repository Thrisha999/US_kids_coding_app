
// import { Link } from "react-router-dom";
// import { FaCog, FaBell, FaUserCircle } from "react-icons/fa";

// export default function Navbar() {
//   return (
//     <nav className="bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
//       {/* Logo */}
//       <div className="text-lg font-bold flex items-center gap-2">
//         <span role="img" aria-label="sparkles">✨</span> Logo
//       </div>

//       {/* Navigation Links */}
//       <div className="flex gap-8 text-base font-medium"> 
//         <Link to="/" className="text-white hover:underline">Home</Link>
//         <Link to="/courses" className="text-white hover:underline">Courses</Link>
//         <Link to="/play" className="text-white hover:underline">Play & Learn</Link>
//         <Link to="/dashboard" className="text-white hover:underline">My Journey</Link>
//         <Link to="/profile" className="text-white hover:underline">Profile</Link>
//       </div>

//       {/* Icons */}
//       <div className="flex items-center gap-6 text-xl text-white">
//         <FaCog className="cursor-pointer" />
//         <FaBell className="cursor-pointer" />
//         <FaUserCircle className="cursor-pointer" />
//       </div>
//     </nav>
//   );
// }

// src/components/Navbar.tsx
// src/components/Navbar.tsx
// src/components/Navbar.tsx
// import { Link } from "react-router-dom";
// import { FaCog, FaBell, FaUserCircle } from "react-icons/fa";
// import { useState } from "react";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="bg-[#00b359] text-white py-3 shadow-md">
//       <nav className="container mx-auto flex justify-between items-center px-4">
        
//         {/* Logo */}
//         <div className="text-lg font-bold flex items-center">
//           ✨ Logo
//         </div>

//         {/* Center Nav Links */}
//         <div className="flex space-x-8 text-base font-medium">
//           <Link to="/" className="text-white hover:underline">Home</Link>
//           <Link to="/courses" className="text-white hover:underline">Courses</Link>
//           <Link to="/play" className="text-white hover:underline">Play & Learn</Link>
//           <Link to="/dashboard" className="text-white hover:underline">Profile</Link>
//         </div>

//         {/* Right side Icons */}
//         <div className="flex items-center space-x-6">
//           <Link to="/settings">
//             <FaCog size={20} className="text-white hover:text-gray-200" />
//           </Link>
//           <button>
//             <FaBell size={20} className="text-white hover:text-gray-200" />
//           </button>

//           {/* Profile Dropdown */}
//           <div className="relative">
//             <button onClick={() => setOpen(!open)}>
//               <FaUserCircle size={24} className="text-white hover:text-gray-200" />
//             </button>

//             {open && (
//               <div className="absolute right-0 mt-2 w-44 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50">
//                 <Link
//                   to="/profile"
//                   className="block px-4 py-2 hover:bg-gray-100"
//                   onClick={() => setOpen(false)}
//                 >
//                   Profile
//                 </Link>
//                 <Link
//                   to="/login"
//                   className="block px-4 py-2 hover:bg-gray-100"
//                   onClick={() => setOpen(false)}
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="block px-4 py-2 hover:bg-gray-100"
//                   onClick={() => setOpen(false)}
//                 >
//                   Signup
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }

// src/components/Navbar.tsx
import { Link } from "react-router-dom";
import { FaCog, FaBell, FaUserCircle } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#00b359] text-white py-3 shadow-md">
      <nav className="container mx-auto flex justify-between items-center px-6">
        
        {/* Logo */}
        <div className="text-lg font-bold flex items-center">
          ✨ Logo
        </div>

        {/* Center Links */}
        <div className="flex space-x-8 text-base font-medium">
          <Link to="/" className="text-white hover:underline">Home</Link>
          <Link to="/courses" className="text-white hover:underline">Courses</Link>
          <Link to="/play" className="text-white hover:underline">Play & Learn</Link>
          <Link to="/dashboard" className="text-white hover:underline">Profile</Link>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-6">
          <Link to="/settings">
            <FaCog size={22} className="text-white hover:text-gray-200 cursor-pointer" />
          </Link>
          <FaBell size={22} className="text-white hover:text-gray-200 cursor-pointer" />

          {/* Profile Dropdown */}
          <div className="relative">
            <FaUserCircle
              size={26}
              className="hover:text-gray-200 cursor-pointer"
              onClick={() => setOpen(!open)}
            />
            {open && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50">
                <Link
                  to="/login"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
