

// import { useParams } from "react-router-dom";

// export default function Course() {
//   const { id } = useParams();
//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-purple-700">📚 Course {id}</h1>
//       <p>List of lessons will appear here.</p>
//     </div>
//   );
// }

import { useParams } from "react-router-dom";

export default function Course() {
  const { id } = useParams();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-r from-green-50 to-blue-100 px-6">
      <h1 className="text-5xl font-extrabold text-green-600 mb-6">
        📘 Course {id}
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Explore fun and interactive lessons in this course! 🐾
      </p>
      <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-xl shadow-lg transition">
        Start Course
      </button>
    </div>
  );
}
