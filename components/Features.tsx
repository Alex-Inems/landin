"use client";

import React from "react";
import { motion } from "framer-motion";

interface Feature {
  icon: string;
  title: string;
  description: string;
  image: string;
}

interface FeaturesProps {
  category: "fashion" | "construction" | "education" | "beauty";
}

// Unique Unsplash images per category
const categoryFeatures: Record<string, Feature[]> = {
  fashion: Array.from({ length: 12 }).map((_, i) => ({
    icon: "👗",
    title: `Fashion Feature ${i + 1}`,
    description: "Stay ahead with the latest fashion trends.",
    image: `https://source.unsplash.com/800x600/?fashion,model&sig=${i + 1}`, // unique image per card
  })),
  construction: Array.from({ length: 12 }).map((_, i) => ({
    icon: "🏗️",
    title: `Construction Feature ${i + 1}`,
    description: "Top-quality construction materials and services.",
    image: `https://source.unsplash.com/800x600/?construction,building&sig=${i + 1}`,
  })),
  education: Array.from({ length: 12 }).map((_, i) => ({
    icon: "📚",
    title: `Education Feature ${i + 1}`,
    description: "Expert courses and certifications online.",
    image: `https://source.unsplash.com/800x600/?education,learning&sig=${i + 1}`,
  })),
  beauty: Array.from({ length: 12 }).map((_, i) => ({
    icon: "💄",
    title: `Beauty Feature ${i + 1}`,
    description: "High-quality beauty essentials and tips.",
    image: `https://source.unsplash.com/800x600/?beauty,skincare&sig=${i + 1}`,
  })),
};

export default function Features({ category }: FeaturesProps) {
  const features = categoryFeatures[category];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">Why Choose Us</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-3xl shadow-2xl hover:shadow-4xl transition-transform duration-500 ease-in-out text-center overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
            >
              {/* Background image */}
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 rounded-3xl"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 rounded-3xl"></div>

              <div className="relative z-10 p-10">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-100">{feature.description}</p>
              </div>

              {/* Hover animation overlay */}
              <motion.div
                className="absolute inset-0 bg-black/10 rounded-3xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
