"use client";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { Anton } from 'next/font/google'

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
});

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white py-8 mt-12 relative">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left Section Initials */}
        <div className="text-3xl font-extrabold"><span className={anton.className}>PF</span></div>

        {/* Middle Section Tagline */}
        <div className="text-center mt-4 md:mt-0 text-sm">
          Made with <span className="text-red-500">❤️</span> and Next.js
        </div>

        {/* Right Section Social Links */}
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="https://github.com/PurvaFatima"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/purva-fatima-88b128287"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="mailto:Purvafatima@gmail.com"
            className="hover:text-gray-400"
          >
            <FaEnvelope size={24} />
          </a>
        </div>
      </div>

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full shadow-lg transition duration-300"
      >
        <FaArrowUp size={20} />
      </button>
    </footer>
  );
}
