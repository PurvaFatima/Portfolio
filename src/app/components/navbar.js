import { Anton } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
});

export default function Navbar() {
  return (
    <nav className="fixed w-full flex justify-between items-center px-6 py-4 bg-black/40 backdrop-blur-md text-white z-50">
      <h1 className="text-2xl"><span className={anton.className}>PF</span></h1>
      <ul className="hidden md:flex gap-8">
        {["Home", "About", "Projects", "Contact"].map((item) => (
          <li
            key={item}
            className="hover:text-pink-400 transition-colors duration-300 cursor-pointer"
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}