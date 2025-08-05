"use client";

import Image from "next/image";

export default function About() {
  return (
    <div className="w-full">
      <div className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/bg.avif"
          alt="About Banner"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            About PixelNoah LMS
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg">
            Empowering learners with real-world skills, one course at a time.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 space-y-20">
        <section className="flex flex-col lg:flex-row gap-10 items-center">
          <div className="relative w-full h-80 lg:h-96 lg:w-1/2">
            <Image
              src="/bg.avif"
              alt="Our Story"
              fill
              className="object-cover  shadow-md"
            />
          </div>
          <div className="lg:w-1/2 space-y-5">
            <h2 className="text-3xl font-bold text-gray-800">Our Journey</h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              PixelNoah LMS was founded with a vision to make high-quality tech
              education available to everyone. From humble beginnings as a small
              group of developers and educators, we’ve grown into a powerful
              platform delivering hands-on, practical learning experiences.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed">
              Our courses are designed to reflect real-world challenges. We
              focus on project-based learning, job-readiness, and building
              confidence through experience.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-8 items-center">
          <div className="relative w-60 h-60 rounded-full overflow-hidden border-4 border-primary shadow-md">
            <Image
              src="/owner.jpg" // Replace with your actual image path
              alt="Owner"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">
              Meet the Founder
            </h2>
            <p className="text-gray-600 mt-2 max-w-xl">
              Hi, I&apos;m <strong>Abdulsemed Abdulshukur</strong> — the creator
              of PixelNoah. As a developer and lifelong learner, I built this
              platform to help people around the world grow their skills and
              build meaningful careers. Everything here is crafted with care,
              precision, and a commitment to your success.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold  text-center mb-10">
            What We’ve Achieved So Far
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-primary">12,000+</p>
              <p className="text-muted-foreground mt-2">Students Enrolled</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary">40+</p>
              <p className="text-muted-foreground mt-2">Courses Published</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-primary">95%</p>
              <p className="text-muted-foreground mt-2">Student Satisfaction</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold  text-center mb-6">Our Roadmap</h2>
          <ul className="space-y-4 max-w-3xl mx-auto text-muted-foreground list-disc list-inside">
            <li>📚 Launch interactive coding environments inside lessons</li>
            <li>📈 Personalized learning paths based on goals</li>
            <li>🧠 AI-driven assessments and skill suggestions</li>
            <li>🌍 Global mentorship and community discussion boards</li>
            <li>🎓 Certification and job placement support</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
