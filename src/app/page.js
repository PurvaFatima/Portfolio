"use client";
import Lottie from "lottie-react";
import Carousel from "./components/carousel";
import waveAnimation from "../../public/animations/Wave.json";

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
      <Carousel />
    </div>
  );
}
