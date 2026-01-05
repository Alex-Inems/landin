"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroProps {
  title: string;
  subtitle: string;
  bgImage?: string; // optional, will use default Unsplash if not provided
  ctaText: string;
  ctaLink: string;
}

// Default Unsplash image for Fashion Hero
const defaultFashionImage =
  "https://images.unsplash.com/photo-1600185364851-c84c4eeabef3?auto=format&fit=crop&w=1600&q=80";

export default function Hero({
  title,
  subtitle,
  bgImage,
  ctaText,
  ctaLink,
}: HeroProps) {
  const background = bgImage || defaultFashionImage;

  return (
    <section className="relative w-full h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      ></div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-500 opacity-60 mix-blend-multiply"></div>

      {/* Floating fashion images */}
      <motion.img
        src="https://images.unsplash.com/photo-1618221419411-f89ebc3f22e6?auto=format&fit=crop&w=200&q=80"
        alt="Fashion Float 1"
        className="absolute top-24 left-12 w-28 rounded-xl shadow-2xl opacity-80"
        animate={{ y: [0, -25, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      />
      <motion.img
        src="https://images.unsplash.com/photo-1600185364851-c84c4eeabef3?auto=format&fit=crop&w=200&q=80"
        alt="Fashion Float 2"
        className="absolute top-40 right-16 w-32 rounded-xl shadow-2xl opacity-80"
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />
      <motion.img
        src="https://images.unsplash.com/photo-1593032465175-5a99930f0b26?auto=format&fit=crop&w=200&q=80"
        alt="Fashion Float 3"
        className="absolute bottom-32 left-20 w-28 rounded-xl shadow-2xl opacity-80"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      {/* Hero text */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center md:text-left px-6 py-10 bg-black/30 backdrop-blur-md rounded-3xl"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-white">
          {title}
        </h1>
        <p className="text-lg md:text-2xl mb-6 text-white/90">{subtitle}</p>
        <motion.a
          href={ctaLink}
          className="inline-block px-10 py-4 rounded-3xl font-bold text-white bg-linear-to-r from-pink-400 via-purple-500 to-indigo-500 shadow-xl hover:scale-105 transition-transform duration-300"
          whileTap={{ scale: 0.95 }}
        >
          {ctaText}
        </motion.a>
      </motion.div>

      {/* Diagonal clip-path at bottom for Webflow style transition */}
      <div className="absolute bottom-0 w-full h-32 bg-gray-50 clip-path-diagonal"></div>

      <style jsx>{`
        .clip-path-diagonal {
          clip-path: polygon(0 0, 100% 20%, 100% 100%, 0% 100%);
        }
      `}</style>
    </section>
  );
}
