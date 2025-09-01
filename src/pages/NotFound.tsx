

// import { Link } from "react-router-dom";

// export default function NotFound() {
//   return (
//     <div className="flex flex-col items-center justify-center h-[70vh] bg-red-50 text-center">
//       <h1 className="text-6xl font-extrabold text-red-600">404</h1>
//       <p className="mt-4 text-xl text-gray-700">Oops! Wrong turn 🚦</p>
//       <p className="mt-2 text-gray-500">The page you’re looking for doesn’t exist.</p>
//       <Link
//         to="/"
//         className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
//       >
//         ⬅ Back to Home
//       </Link>
//     </div>
//   );
// }

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-r from-gray-50 to-red-50 px-6">
      <h1 className="text-7xl font-extrabold text-red-600 mb-4">404</h1>
      <p className="text-lg text-gray-700 mb-6">Oops! Page not found 🐾</p>
      <Link
        to="/"
        className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-lg font-semibold rounded-xl shadow-lg transition"
      >
        Go Home
      </Link>
    </div>
  );
}
