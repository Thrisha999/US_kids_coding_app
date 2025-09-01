export default function ChildDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-[#00b359] text-white py-4 px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Child Dashboard</h1>
        <button className="bg-white text-[#00b359] font-semibold px-4 py-2 rounded-lg shadow">
          Log out
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Coding Section */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-[#00b359] mb-4">🚀 Coding Area</h2>
          <p className="text-gray-600 mb-4">Learn coding with fun lessons and projects.</p>
          <button className="bg-[#00b359] text-white px-4 py-2 rounded-lg hover:bg-green-700">
            Start Coding
          </button>
        </div>

        {/* Play & Learn Section */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-[#00b359] mb-4">🎮 Play & Learn</h2>
          <p className="text-gray-600 mb-4">Play games and learn at the same time!</p>
          <button className="bg-[#00b359] text-white px-4 py-2 rounded-lg hover:bg-green-700">
            Play Now
          </button>
        </div>

        {/* Rewards Section */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-[#00b359] mb-4">🏆 My Rewards</h2>
          <p className="text-gray-600 mb-4">Check your stars, badges, and achievements.</p>
          <button className="bg-[#00b359] text-white px-4 py-2 rounded-lg hover:bg-green-700">
            View Rewards
          </button>
        </div>
      </main>
    </div>
  );
}
