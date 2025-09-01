
// export default function Profile() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-pink-700">👤 Profile</h1>
//       <p>Here the kid can set avatar, see achievements, and shop items.</p>
//     </div>
//   );
// }

export default function Profile() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-r from-pink-50 to-red-100 px-6">
      <h1 className="text-5xl font-extrabold text-pink-600 mb-6">👩‍🎓 Profile</h1>
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <img
          src="https://i.pravatar.cc/150"
          alt="User Avatar"
          className="w-28 h-28 mx-auto rounded-full mb-4"
        />
        <h2 className="text-2xl font-bold text-gray-800">Student Name</h2>
        <p className="text-gray-600 mb-4">Learner | Animal Kingdom 🐘🦊</p>
        <button className="px-6 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl shadow">
          Edit Profile
        </button>
      </div>
    </div>
  );
}

