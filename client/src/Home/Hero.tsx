"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const backgrounds = [
  {
    title: "Learn Anytime, Anywhere",
    description:
      "Discover a flexible learning experience that fits perfectly into your busy schedule. Whether at home, work, or on the go, your growth is always within reach.",
    image: "/home.png",
  },
  {
    title: "Master In-Demand Skills",
    description:
      "From technology to creative fields, explore courses designed by industry leaders and stay ahead in today’s fast-paced world with skills that truly matter.",
    image: "/home2.png",
  },
  {
    title: "Join Expert-Led Online Courses",
    description:
      "Engage with passionate instructors, join a thriving learning community, and unlock opportunities to apply your knowledge in real-world projects.",
    image: "/about.avif",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % backgrounds.length);
    }, 6000); // smoother pacing, change every 6s
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative h-[70vh] bg-cover bg-center py-20 transition-all duration-700 ease-in-out"
      style={{ backgroundImage: `url('${backgrounds[currentIndex].image}')` }}
      aria-label="Hero Section"
    >
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center space-y-6 px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="space-y-4"
          >
            <h1 className="text-3xl leading-tight font-extrabold text-white sm:text-4xl md:text-6xl">
              {backgrounds[currentIndex].title}
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
              {backgrounds[currentIndex].description}
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Button
                className="text-background rounded-full px-12 py-5 shadow-lg transition-transform hover:scale-105"
                asChild
              >
                <Link href="/courses">Get Started</Link>
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
