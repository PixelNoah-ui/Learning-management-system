"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  BookOpen,
  BookOpenText,
  GraduationCap,
  Library,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  const HomeCardContent = [
    {
      title: "BEST INDUSTRY LEADERS",
      icon: <GraduationCap size={50} className="text-primary" />,
    },
    {
      title: "LEARN COURSES ONLINE",
      icon: <BookOpenText size={50} className="text-primary" />,
    },
    {
      title: "BOOK LIBRARY & STORE",
      icon: <Library size={50} className="text-primary" />,
    },
  ];

  return (
    <section
      className="relative  py-16 h-fit bg-cover bg-center"
      style={{ backgroundImage: "url('/home.avif')" }}
      aria-label="Hero Section"
    >
      <div className="absolute inset-0 bg-black/10" aria-hidden="true" />

      <motion.div className="relative items-center md:items-start z-10 max-w-7xl mx-auto h-full flex flex-col  justify-center space-y-4 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3 max-w-2xl text-white"
        >
          <h1 className="gap-3 text-3xl sm:text-4xl md:text-5xl font-bold">
            Learn Anything, Anytime from{" "}
            <span className="text-primary">PixelNoah</span>
          </h1>
          <p className="text-lg md:text-xl">
            Master in-demand skills with expert-led online courses. Learn at
            your own pace, anytime from anywhere.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button className="px-12 py-5 text-background rounded-full" asChild>
            <Link href="/courses">Get Started</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-8  justify-center md:sm:justify-start  flex-wrap mt-12"
        >
          {HomeCardContent.map((content, index) => (
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.2, ease: "easeOut" }}
              key={index}
              className="bg-black/60 py-4  px-6 md:py-8 text-white"
            >
              <li className="flex gap-3">
                <div>{content.icon}</div>
                <div className="flex flex-col gap-4 items-start">
                  <h1 className="uppercase md:text-xl font-medium">
                    {content.title}
                  </h1>
                  <span className="flex items-center cursor-pointer text-primary gap-1 text-xs md:text-base hover:gap-2 transition-all transform">
                    READ MORE <ArrowRightIcon />
                  </span>
                </div>
              </li>
            </motion.ul>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
