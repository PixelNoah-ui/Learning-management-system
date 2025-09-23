"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "Sign Up",
      description: "Create your account to get started with our platform.",
      icon: "👤",
    },
    {
      title: "Browse Courses",
      description:
        "Explore a wide range of courses tailored to your interests.",
      icon: "📚",
    },
    {
      title: "Enroll & Learn",
      description: "Enroll in a course and start learning at your own pace.",
      icon: "🎓",
    },
    {
      title: "Track Progress",
      description: "Monitor your learning journey and achievements.",
      icon: "📈",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-12 space-y-4 text-center">
        <h1 className="text-2xl font-bold md:text-3xl lg:text-4xl">
          How <span className="text-primary">it works</span>
        </h1>
        <p className="text-muted-foreground mx-auto max-w-xl">
          Follow these simple steps to start your learning journey.
        </p>
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-12 sm:flex-row">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="relative flex flex-col items-center space-y-6 text-center sm:w-1/4"
          >
            <div className="hover:border-primary relative flex h-24 w-24 items-center justify-center rounded-full border-2 text-4xl shadow-lg transition-colors">
              {step.icon}
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-muted-foreground text-sm">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
