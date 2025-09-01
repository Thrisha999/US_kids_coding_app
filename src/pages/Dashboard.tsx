


// import { FaChartLine, FaCheckCircle, FaMedal } from "react-icons/fa";
// import PandaImg from "../assets/panda.png";
// import CoursesImg from "../assets/fox1.png";
// import PlayImg from "../assets/elephant1.png";
// import RewardsImg from "../assets/giraffe.png";

// export default function Dashboard() {
//   return (
//     <div className="min-h-screen w-full bg-gradient-to-b from-[#00b359] to-[#008f4d] flex flex-col items-center py-10 px-6">
      
//       {/* Title */}
//       <h1 className="text-4xl font-bold text-white mb-10">Dashboard</h1>

//       {/* Main Content Row */}
//       <div className="flex flex-col lg:flex-row gap-10 w-full max-w-6xl">
        
//         {/* Left: Panda Section */}
//         <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center">
//           <img
//             src={PandaImg}
//             alt="Panda"
//             className="h-64 object-contain mb-6"
//           />
//           <h2 className="text-2xl font-bold text-gray-800">Welcome Back!</h2>
//           <p className="text-gray-600">Keep learning and playing 🎉</p>
//         </div>

//         {/* Right: Cards Section */}
//         <div className="flex-1 flex flex-col gap-6">
          
//           {/* Courses */}
//           <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-6 hover:scale-105 transition">
//             <img src={CoursesImg} alt="Courses" className="h-20 w-20 object-contain" />
//             <div>
//               <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//                 <FaChartLine className="text-[#00b359]" /> Courses
//               </h3>
//               <p className="text-gray-600 text-sm">
//                 Explore fun coding courses and challenges.
//               </p>
//             </div>
//           </div>

//           {/* Play */}
//           <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-6 hover:scale-105 transition">
//             <img src={PlayImg} alt="Play" className="h-20 w-20 object-contain" />
//             <div>
//               <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//                 <FaCheckCircle className="text-[#00b359]" /> Play & Learn
//               </h3>
//               <p className="text-gray-600 text-sm">
//                 Solve puzzles and learn coding in a fun way.
//               </p>
//             </div>
//           </div>

//           {/* Rewards */}
//           <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-6 hover:scale-105 transition">
//             <img src={RewardsImg} alt="Rewards" className="h-20 w-20 object-contain" />
//             <div>
//               <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
//                 <FaMedal className="text-[#00b359]" /> Rewards
//               </h3>
//               <p className="text-gray-600 text-sm">
//                 Earn rewards and badges as you progress.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { FaStar, FaMedal, FaCheckCircle, FaChartLine } from "react-icons/fa";
import PandaImg from "../assets/panda.png";
import CoursesImg from "../assets/fox1.png";
import PlayImg from "../assets/elephant1.png";
import RewardsImg from "../assets/giraffe.png";

export default function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* Top Welcome Section */}
      <div className="bg-teal-50 rounded-lg shadow p-8 flex justify-between items-center mx-8 mt-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back, Leo!</h1>
          <p className="text-gray-600 mt-2">
            Astro the Panda is excited to see your progress!
          </p>
        </div>
        <img src={PandaImg} alt="Panda" className="h-40 object-contain" />
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-4 gap-6 mx-8 mt-8">
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <FaStar className="text-3xl text-green-600 mb-2" />
          <h2 className="text-xl font-bold">5,200 XP</h2>
          <p className="text-gray-500 text-sm">Keep earning XP to unlock adventures!</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <FaMedal className="text-3xl text-green-600 mb-2" />
          <h2 className="text-xl font-bold">12</h2>
          <p className="text-gray-500 text-sm">Badges Earned</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <FaCheckCircle className="text-3xl text-green-600 mb-2" />
          <h2 className="text-xl font-bold">85</h2>
          <p className="text-gray-500 text-sm">Activities Completed</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <FaChartLine className="text-3xl text-green-600 mb-2" />
          <h2 className="text-xl font-bold text-green-600">Level 7</h2>
          <p className="text-gray-500 text-sm">You’re advancing quickly!</p>
        </div>
      </div>

      {/* Feature Cards Section */}
      <div className="grid grid-cols-3 gap-6 mx-8 mt-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <img src={CoursesImg} alt="Courses" className="h-40 w-full object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-bold">Courses</h3>
            <p className="text-gray-600 text-sm mt-1">
              Start your coding journey with Codley the Fox!
            </p>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700">
              Explore Courses
            </button>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <img src={PlayImg} alt="Play" className="h-40 w-full object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-bold">Play & Learn</h3>
            <p className="text-gray-600 text-sm mt-1">
              Fun games and quizzes with Echo the Elephant!
            </p>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700">
              Start Playing
            </button>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <img src={RewardsImg} alt="Rewards" className="h-40 w-full object-cover" />
          <div className="p-4">
            <h3 className="text-lg font-bold">Profile & Rewards</h3>
            <p className="text-gray-600 text-sm mt-1">
              Customize your avatar and see your rewards!
            </p>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700">
              View Profile
            </button>
          </div>
        </div>
      </div>

      {/* Learning Journey Section */}
      <div className="bg-white shadow rounded-lg p-6 mx-8 mt-8">
        <h3 className="text-lg font-bold mb-4">My Learning Journey</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">Beginner Coding</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
              <div className="bg-green-600 h-3 rounded-full w-full"></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Block Programming</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
              <div className="bg-green-600 h-3 rounded-full w-3/4"></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">75/100 XP</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Logic Puzzles</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
              <div className="bg-green-600 h-3 rounded-full w-2/5"></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">40/100 XP</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Creative Projects</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
              <div className="bg-green-600 h-3 rounded-full w-1/10"></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">01/100 XP</p>
          </div>
        </div>
      </div>

      
    </div>
  );
}
