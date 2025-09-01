

// export default function Footer() {
//   return (
//     <footer className="bg-green-600 text-white py-4">
//       <div className="container mx-auto flex justify-center items-center space-x-10 text-base font-medium">
//         <a href="#" className="text-white hover:underline">Company</a>
//         <a href="#" className="text-white hover:underline">Support</a>
//         <a href="#" className="text-white hover:underline">Legal</a>
//         <span>© 2025 Kids Coding App. All Rights Reserved.</span>
//       </div>
//     </footer>
//   );
// }

import { FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-green-600 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-6">
         {/* Center - Copyright */}
        <div className="text-base font-medium">
          © 2025 Kids Coding App. All Rights Reserved.
        </div>
        {/* Left - Links */}
        <div className="flex space-x-8 text-base font-medium">
          <a href="#" className="text-white hover:underline">Company</a>
          <a href="#" className="text-white hover:underline">Support</a>
          <a href="#" className="text-white hover:underline">Legal</a>
        </div>

       

        {/* Right - Social Media */}
        <div className="flex space-x-6 text-xl">
          <a href="#" aria-label="Twitter" className="text-white hover:text-gray-200">
            <FaTwitter />
          </a>
          <a href="#" aria-label="Instagram" className="text-white hover:text-gray-200">
            <FaInstagram />
          </a>
          <a href="#" aria-label="YouTube" className="text-white hover:text-gray-200">
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
}
