"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaJs
} from "react-icons/fa";
import { SiTailwindcss, SiFirebase, SiNextdotjs } from "react-icons/si";

const techStack = [
  { icon: <FaReact className="text-cyan-400 w-24 h-24" />, name: "React" },
  { icon: <SiNextdotjs className="text-white w-24 h-24" />, name: "Next.js" },
  { icon: <FaNodeJs className="text-green-500 w-24 h-24" />, name: "Node.js" },
  { icon: <FaHtml5 className="text-orange-500 w-24 h-24" />, name: "HTML5" },
  { icon: <FaCss3Alt className="text-blue-500 w-24 h-24" />, name: "CSS3" },
  { icon: <FaJs className="text-yellow-400 w-24 h-24" />, name: "JavaScript" },
  { icon: <SiTailwindcss className="text-cyan-500 w-24 h-24" />, name: "TailwindCSS" },
  { icon: <SiFirebase className="text-yellow-500 w-24 h-24" />, name: "Firebase" },
  { icon: <FaGithub className="text-white w-24 h-24" />, name: "GitHub" },
];
const TechStackCarousel = () => {
  return (
    <section className="py-16 text-white">
      <h2 className="text-center text-8xl font-bold mb-10">Tech Stack</h2>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={3}
        spaceBetween={30}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        className="max-w-5xl mx-auto"
      >
        {techStack.map((tech, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center gap-3">
              {tech.icon}
              <p className="text-lg">{tech.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TechStackCarousel;