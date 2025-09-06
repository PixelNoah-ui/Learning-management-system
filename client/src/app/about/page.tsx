"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/about1.avif"
          alt="About Banner"
          fill
          className="object-cover"
        />
        <motion.div
          className="absolute inset-0 bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="relative z-10 text-center text-white px-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            About PixelNoah LMS
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg md:text-xl drop-shadow-md">
            Empowering learners with real-world skills, one course at a time.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 space-y-28">
        {/* Our Journey */}
        <motion.section
          className="flex flex-col lg:flex-row gap-10 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="relative w-full h-80 lg:h-96 lg:w-1/2 overflow-hidden rounded-xl shadow-xl">
            <Image
              src="/bg.avif"
              alt="Our Story"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="lg:w-1/2 space-y-5">
            <h2 className="text-3xl font-bold text-gray-900">Our Journey</h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              PixelNoah LMS was founded with a vision to make high-quality tech
              education accessible to everyone. From humble beginnings, we’ve
              grown into a platform delivering hands-on, practical learning.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Our courses focus on project-based learning, real-world
              challenges, and building confidence through experience.
            </p>
          </div>
        </motion.section>

        {/* Founder */}
        <motion.section
          className="flex flex-col md:flex-row gap-8 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="relative w-60 h-60 rounded-full overflow-hidden border-4 border-primary shadow-lg hover:scale-105 transition-transform duration-500">
            <Image
              src="/admin.jpg"
              alt="Founder"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">
              Meet the Founder
            </h2>
            <p className="text-gray-600 mt-2 max-w-xl leading-relaxed">
              Hi, I&apos;m <strong>Abdulsemed Abdulshukur</strong> — the creator
              of PixelNoah. As a developer and lifelong learner, I built this
              platform to help people around the world grow skills and build
              meaningful careers.
            </p>
          </div>
        </motion.section>

        {/* Achievements */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-center mb-10">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "12,000+", label: "Students Enrolled" },
              { value: "40+", label: "Courses Published" },
              { value: "95%", label: "Student Satisfaction" },
            ].map((item) => (
              <motion.div
                key={item.label}
                className="p-6 rounded-xl shadow-lg bg-white"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <p className="text-5xl font-bold text-primary">{item.value}</p>
                <p className="text-gray-500 mt-2">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Roadmap */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-center mb-6">Our Roadmap</h2>
          <ul className="space-y-4 max-w-3xl mx-auto text-gray-600 list-disc list-inside">
            {[
              "Launch interactive coding environments inside lessons",
              "Personalized learning paths based on goals",
              "AI-driven assessments and skill suggestions",
              "Global mentorship and community discussion boards",
              "Certification and job placement support",
            ].map((item, idx) => (
              <motion.li
                key={idx}
                className="flex items-start gap-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
              >
                <span className="text-primary text-lg">📌</span> {item}
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
