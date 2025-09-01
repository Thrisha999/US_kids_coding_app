
// import { useParams } from "react-router-dom";

// export default function Lesson() {
//   const { id } = useParams();

//   return (
//     <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-r from-purple-50 to-pink-100 px-6">
//       <h1 className="text-5xl font-extrabold text-purple-600 mb-6">
//         📖 Lesson {id}
//       </h1>
//       <p className="text-lg text-gray-700 mb-6">
//         Let’s dive into this exciting lesson! 🚀
//       </p>
//       <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold rounded-xl shadow-lg transition">
//         Start Lesson
//       </button>
//     </div>
//   );
// }

export default function Footer() {
  return (
    <footer className="bg-brandGreen text-white mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 text-sm">
        {/* Left side links */}
        <div className="flex gap-6 mb-4 md:mb-0">
          <a href="#">Company</a>
          <a href="#">Support</a>
          <a href="#">Legal</a>
        </div>

        {/* Right side social icons */}
        <div className="flex gap-4 text-lg">
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>
      </div>
    </footer>
  );
}
