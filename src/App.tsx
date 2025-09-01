
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Course from "./pages/Course";
// import Lesson from "./pages/Lesson";
// import Login from "./pages/Login";
// import Profile from "./pages/Profile";
// import NotFound from "./pages/NotFound";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen flex flex-col bg-gray-50">
//         {/* Global Navbar */}
//         <Navbar />

//         {/* Main Content */}
//         <main className="flex-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/course/:id" element={<Course />} />
//             <Route path="/lesson/:id" element={<Lesson />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </main>

//         {/* Global Footer */}
//         <footer className="bg-[#00b359] text-white py-4 text-center">
//           <div className="flex justify-center space-x-6 text-sm">
//             <a href="#" className="hover:underline">Company</a>
//             <a href="#" className="hover:underline">Support</a>
//             <a href="#" className="hover:underline">Legal</a>
//           </div>
//           <p className="mt-2 text-xs">© 2025 Kids Coding App. All Rights Reserved.</p>
//         </footer>
//       </div>
//     </BrowserRouter>
//   );
// }

// src/App.tsx
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Course from "./pages/Course";
// import Lesson from "./pages/Lesson";
// import Login from "./pages/Login";
// import Profile from "./pages/Profile";
// import NotFound from "./pages/NotFound";
// import Play from "./pages/Play";   // ✅ Import Play page

// export default function App() {
//   return (
//     <Router>
//       <div className="min-h-screen flex flex-col">
//         <Navbar />

//         <main className="flex-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/course/:id" element={<Course />} />
//             <Route path="/lesson/:id" element={<Lesson />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/play" element={<Play />} /> {/* ✅ Added Play route */}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </main>
//       </div>
//     </Router>
//   );
// }

// src/App.tsx
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// // Pages
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Courses from "./pages/Course";
// import Play from "./pages/Play";
// import Profile from "./pages/Profile";

// export default function App() {
//   return (
//     <Router>
//       <div className="min-h-screen flex flex-col">
//         {/* ✅ Navbar always on top */}
//         <Navbar />

//         {/* ✅ Page Content */}
//         <main className="flex-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/courses" element={<Courses />} />
//             <Route path="/play" element={<Play />} />
//             <Route path="/profile" element={<Profile />} />
//           </Routes>
//         </main>

//         {/* ✅ Footer always at bottom */}
//         <Footer />
//       </div>
//     </Router>
//   );
// }



// // src/App.tsx
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Course from "./pages/Course";
// import Lesson from "./pages/Lesson";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Profile from "./pages/Profile";
// import Play from "./pages/Play";
// import NotFound from "./pages/NotFound";

// export default function App() {
//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen w-full">
//         {/* Navbar (appears on all pages) */}
//         <Navbar />

//         {/* Main content */}
//         <main className="flex-1 w-full">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/course/:id" element={<Course />} />
//             <Route path="/lesson/:id" element={<Lesson />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/play" element={<Play />} />
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </main>
//       </div>
//     </Router>
//   );
// }

// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // ✅ import Footer
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Course from "./pages/Course";
import Lesson from "./pages/Lesson";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Play from "./pages/Play";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen w-full">
        {/* Navbar (appears on all pages) */}
        <Navbar />

        {/* Main content */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/course/:id" element={<Course />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/play" element={<Play />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* ✅ Footer (appears on all pages) */}
        <Footer />
      </div>
    </Router>
  );
}
