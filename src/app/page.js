"use client";
import { motion } from "framer-motion";
import Navbar from "./components/navbar";
import Lottie from "lottie-react";
import Carousel from "./components/carousel";
import waveAnimation from "../../public/animations/Wave.json";
import Me from "../Images/me.webp";
import {
  FaReact,
  FaCode,
  FaFigma,
} from "react-icons/fa";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center">
        {/* Left Animation */}
        <div className="w-64 md:w-1/2">
          <Lottie animationData={waveAnimation} loop={true} />
        </div>

        {/* Right Intro */}
        <div className="md:w-1/2 text-center md:text-left mt-6 md:mt-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold drop-shadow-lg">
            Hi, I am Purva.
          </h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200">
            I’m a Frontend Developer and design enthusiast, building interactive
            web experiences with React, Tailwind, and modern technologies.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20"
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 px-6">
          {/* Left - Image */}
          <motion.img
            src={Me.src}
            alt="Purva Fatima"
            className="w-60 h-60 object-cover rounded-2xl shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* Right - Text */}
           <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl font-bold mb-6">About Me</h2>
          <p className="text-xl text-amber-50 leading-relaxed mb-6">
            I’m a frontend developer with a strong passion for building 
            visually appealing and user-friendly digital experiences. 
            My love for design pushes me to go beyond functionality and 
            create products that are both intuitive and engaging.
          </p>
          <p className="text-lg text-amber-50 leading-relaxed mb-6">
            Whether it’s crafting clean interfaces with <span className="font-semibold">React & Next.js </span> 
             or prototyping ideas in <span className="font-semibold">Figma</span>, I enjoy turning concepts 
            into smooth, interactive realities.
          </p>

          {/* Skills Icons */}
          <div className="flex gap-6 text-3xl mt-4">
            <FaReact title="React" />
            <FaFigma title="Figma" />
            <FaCode title="Frontend" />
          </div>

            {/* Buttons */}
            <div className="flex gap-4 justify-center md:justify-start pt-6">
              <a
                href="/PurvaFatima_CV.pdf"
                className="p-6 py-2 bg-black text-white rounded-xl shadow-md hover:bg-purple-700 transition"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <Carousel />
    </div>
  );
}
