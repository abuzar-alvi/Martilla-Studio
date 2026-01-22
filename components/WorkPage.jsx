"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  // Static Logos
  {
    num: "01",
    category: "static logos",
    description: "This design features high-impact, anime-inspired gaming logos with bold typography, dynamic characters, and dramatic lighting.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Custom Typography" },
      { name: "Digital Illustration & Effects" },
    ],
    image: "/work/1.jpeg",
  },
  {
    num: "02",
    category: "static logos",
    description: "This design presents anime-inspired gaming logos with intense visuals, bold typography, and powerful character compositions for strong digital branding.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Custom Typography" },
      { name: "Digital Illustration & Effects" },
    ],
    image: "/work/2.jpeg",
  },
  {
    num: "03",
    category: "static logos",
    description: "This design features anime-themed gaming banners with bold typography, energetic characters, and high-contrast lighting for strong visual impact.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Custom Typography" },
      { name: "Digital Illustration & Effects" },
    ],
    image: "/work/3.jpeg",
  },
  // Vector Art Logo
  {
    num: "04",
    category: "vector art logo",
    description: "This collection features custom-designed mascot logos and vector avatars, specifically tailored for gaming and digital branding.",
    stack: [
      { name: "Adobe Illustrator" },
      { name: "Vector Illustration" },
      { name: "Mascot Design" },
    ],
    image: "/work/4.jpeg",
  },
  {
    num: "05",
    category: "vector art logo",
    description: "Professional vector art portraits designed for social media and content creators, focusing on clean stylized aesthetics and unique character representation.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Digital Portrait Art" },
      { name: "Stylized Illustration" },
    ],
    image: "/work/5.jpeg",
  },
  // Overlays
  {
    num: "06",
    category: "overlays",
    description: "Custom-designed Twitch and YouTube stream overlays featuring dynamic UI elements, matching 'Starting Soon' and 'BRB' screens, and cohesive social panels for professional broadcasting.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Stream Branding" },
      { name: "UI/UX Design" },
    ],
    image: "/work/6.jpeg",
  },
  {
    num: "07",
    category: "overlays",
    description: "High-quality gaming overlays with mascot integration and futuristic aesthetic designs, including customized alert systems, webcam frames, and modular stream components.",
    stack: [
      { name: "Digital Art" },
      { name: "Brand Identity" },
      { name: "Stream Setup Design" },
    ],
    image: "/work/7.jpeg",
  },
  // Twitch Static Emotes
  {
    num: "08",
    category: "twitch static emotes",
    description: "Collection of custom Twitch static emotes featuring expressive character designs with various emotions and reactions, perfect for enhancing chat interaction.",
    stack: [
      { name: "Adobe Photoshop" },
      { name: "Emote Design" },
      { name: "Character Art" },
    ],
    image: "/work/8.jpeg",
  },
  // Animated Emotes
  {
    num: "09",
    category: "animated emotes",
    description: "Animated Twitch emotes with smooth looping animations, bringing dynamic motion to chat expressions and enhancing viewer engagement.",
    stack: [
      { name: "Adobe After Effects" },
      { name: "Animation" },
      { name: "Motion Graphics" },
    ],
    image: "/work/9.mp4",
    isVideo: true,
  },
  {
    num: "10",
    category: "animated emotes",
    description: "High-quality animated emotes featuring fluid character movements and expressive animations optimized for Twitch streaming platforms.",
    stack: [
      { name: "Adobe After Effects" },
      { name: "Frame-by-Frame Animation" },
      { name: "Digital Animation" },
    ],
    image: "/work/10.mp4",
    isVideo: true,
  },
  // Animated Overlays
  {
    num: "11",
    category: "animated overlays",
    description: "Dynamic animated stream overlays with motion graphics, featuring animated panels, alerts, and transitions for professional live streaming setups.",
    stack: [
      { name: "Adobe After Effects" },
      { name: "Motion Design" },
      { name: "Stream Graphics" },
    ],
    image: "/work/11.mp4",
    isVideo: true,
  },
  {
    num: "12",
    category: "animated overlays",
    description: "Premium animated overlay packages with synchronized elements, including animated starting screens, webcam frames, and interactive alert systems for Twitch and YouTube.",
    stack: [
      { name: "Adobe After Effects" },
      { name: "Animation" },
      { name: "Broadcast Design" },
    ],
    image: "/work/12.mp4",
    isVideo: true,
  },
  // NSFW  Art
  {
    num: "13",
    category: "NSFW art",
    description: "Collection of mature-rated digital character illustrations featuring stylized character designs with professional anatomy and shading techniques.",
    stack: [
      { name: "Digital Painting" },
      { name: "Character Design" },
      { name: "Adobe Photoshop" },
    ],
    image: "/work/13.jpeg",
  },
  // Own Character Art
  {
    num: "14",
    category: "own character art",
    description: "Original character designs showcasing diverse styles from anime-inspired to fantasy art, featuring unique character concepts with detailed backgrounds and atmospheric lighting.",
    stack: [
      { name: "Character Illustration" },
      { name: "Concept Art" },
      { name: "Digital Art" },
    ],
    image: "/work/14.jpeg",
  },
  // Banners
  {
    num: "15",
    category: "banners",
    description: "Professional gaming and streaming banners with vibrant character art, dynamic typography, and eye-catching compositions for social media and streaming platforms.",
    stack: [
      { name: "Banner Design" },
      { name: "Branding" },
      { name: "Graphic Design" },
    ],
    image: "/work/15.jpeg",
  },
];

const WorkPage = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          {/* project info */}
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">
              {/* outline num */}
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              {/* project category */}
              <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize">
                {project.category}
              </h2>
              {/* project description */}
              <p className="text-white/60">{project.description}</p>
              {/* stock */}
              <ul className="flex gap-4 flex-wrap">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-xl text-accent">
                      {item.name}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          {/* project picture with slider */}
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index} className="w-full">
                    <div className="h-[300px] md:h-[460px] group flex justify-center items-center bg-white/5 rounded-2xl px-2 py-4 overflow-hidden">
                      <div className="relative w-full h-full rounded-xl overflow-hidden">
                        {project.isVideo ? (
                          <video
                            src={project.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-fit h-full object-contain rounded-xl"
                          />
                        ) : (
                          <Image
                            src={project.image}
                            fill
                            priority
                            sizes="100%"
                            className="w-fit h-full object-contain rounded-xl"
                            alt={project.title || ""}
                          />
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              <WorkSliderBtns
                containerStyles="flex gap-4 mt-4 justify-start xl:justify-end"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all rounded-lg"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default WorkPage;
