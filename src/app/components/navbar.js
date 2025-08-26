"use client";
import Link from "next/link";
import { Anton } from "next/font/google";
import { usePathname } from "next/navigation"

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
});

export default function Navbar(

) {
    const pathname = usePathname()

  // Map pathnames to titles
  const titles = {
    "/": "Home",
    "/about": "About",
    "/projects": "Projects",
    "/contact": "Contact",
  }

  const title = titles[pathname] || ""
  return (
    <nav className=" relative w-full flex justify-between items-center px-6 py-4 bg-black/40 backdrop-blur-md text-white z-50">
      <h1 className="text-2xl">
        <Link href="/" className={anton.className}>
          PF
        </Link>
      </h1>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold">{title}</span>
      </div>
      <ul className="hidden md:flex gap-8 z-10">
        <li>
          <Link
            href="/"
            className="text-lg hover:text-pink-400 transition-colors duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="text-lg hover:text-pink-400 transition-colors duration-300"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/projects"
            className="text-lg hover:text-pink-400 transition-colors duration-300"
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="text-lg hover:text-pink-400 transition-colors duration-300"
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
