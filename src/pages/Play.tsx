// src/pages/Play.tsx
import { FaPuzzlePiece, FaGamepad, FaBrain } from "react-icons/fa";

export default function Play() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#f9fdf9] to-[#e8f8f0] flex flex-col">
      {/* Header Section */}
      <div className="bg-[#e6fdf3] py-10 px-8 flex items-center justify-between rounded-b-2xl shadow">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Play & Learn 🎮</h1>
          <p className="text-gray-600 mt-2">
            Solve puzzles, play games, and learn coding in a fun way!
          </p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
          alt="Play Icon"
          className="w-24 h-24"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 flex-1">
        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-xl transition">
          <FaPuzzlePiece className="text-green-600 text-5xl mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Coding Puzzles
          </h2>
          <p className="text-gray-600 text-center">
            Solve fun puzzles to practice your logic and coding skills.
          </p>
          <button className="mt-4 bg-[#00b359] text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[#00994d]">
            Start Puzzle
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-xl transition">
          <FaGamepad className="text-green-600 text-5xl mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Mini Games
          </h2>
          <p className="text-gray-600 text-center">
            Play coding-based mini-games and boost your problem-solving.
          </p>
          <button className="mt-4 bg-[#00b359] text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[#00994d]">
            Play Now
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-xl transition">
          <FaBrain className="text-green-600 text-5xl mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Logic Challenges
          </h2>
          <p className="text-gray-600 text-center">
            Take on logic challenges and unlock rewards for your progress.
          </p>
          <button className="mt-4 bg-[#00b359] text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[#00994d]">
            Try Challenge
          </button>
        </div>
      </div>

     
    </div>
  );
}
