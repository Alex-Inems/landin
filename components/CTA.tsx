"use client";

import React from "react";
import { motion } from "framer-motion";

interface CTAProps {
  text: string;
  link: string;
}

export default function CTA({ text, link }: CTAProps) {
  return (
    <section className="py-24 bg-linear-to-r from-pink-500 via-purple-600 to-indigo-500 text-white">
      <div className="max-w-4xl mx-auto text-center px-4">
        <motion.h2
          className="text-4xl font-extrabold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {text}
        </motion.h2>
        <motion.a
          href={link}
          className="inline-block px-10 py-5 rounded-3xl font-bold bg-black/20 backdrop-blur-lg hover:scale-105 transition-transform"
          whileTap={{ scale: 0.95 }}
        >
          Take Action
        </motion.a>
      </div>
    </section>
  );
}
