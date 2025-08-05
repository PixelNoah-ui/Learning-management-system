import { Button } from "@/components/ui/button";
import CourseCard from "@/components/ui/CourseCard";
import { BookOpenCheck, TimerIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="max-w-7xl mx-auto px-6 space-y-7 md:px-10 py-12 ">
      <div className="flex flex-col  lg:flex-row gap-8 lg:gap-12 border-b-2 pb-12 ">
        <aside
          className="md:sticky top-20 basis-2/5 sm:self-start w-full   border border-gray-200 shadow-lg bg-white"
          style={{ minHeight: "fit-content" }}
        >
          <div className="relative h-72 w-full  overflow-hidden">
            <Image src="/bg.avif" alt="banner" fill className="object-cover" />
          </div>
          <div className="space-y-4 px-6 py-8">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Learn Javascript Full-course
            </h1>
            <div className="flex items-center text-2xl font-semibold gap-2">
              <span className="font-bold text-gray-900">$85</span>
              <span className="line-through text-sm text-gray-400">$124</span>
              <span className="text-red-600 font-semibold text-sm">
                35% Off
              </span>
            </div>
            <div className="flex items-center text-lg font-medium text-gray-600 gap-3">
              <TimerIcon className="w-5 h-5" /> 42hr
            </div>
            <div className="flex items-center gap-3 text-gray-600 font-medium">
              <BookOpenCheck className="w-5 h-5" /> 12 Lessons
            </div>
            <Button
              asChild
              className="px-8 py-3 rounded-full text-background font-bold "
            >
              <Link href="/enroll"> Enroll Now</Link>
            </Button>
          </div>
        </aside>

        <main className="flex flex-col space-y-10 basis-3/5 text-gray-800">
          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              Course Description
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Unlock the full potential of JavaScript — the language of the web
              — with this comprehensive, hands-on course designed for absolute
              beginners and intermediate developers alike. Whether you&apos;re
              aiming to build powerful websites, interactive frontends, or
              scalable backends, this course will take you from the very
              foundations to mastering modern JavaScript features and patterns
              used by top developers in real-world projects.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              Who This Course Is For?
            </h2>
            <div className="space-y-3 text-base text-gray-600 leading-relaxed">
              <p>
                Beginners with no prior coding experience who want to start
                learning JavaScript from the ground up.
              </p>
              <p>
                Frontend developers looking to strengthen their understanding of
                core JavaScript before moving into frameworks like React.
              </p>
              <p>
                Backend developers or programmers from other languages
                transitioning to full-stack JavaScript development.
              </p>
              <p>
                Students, career changers, or self-taught learners preparing for
                interviews or real-world web development projects.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              Prerequisites
            </h2>
            <div className="space-y-3 text-base text-gray-600 leading-relaxed">
              <p>No prior programming experience is required.</p>
              <p>
                Basic computer literacy (using a browser, installing apps,
                navigating folders).
              </p>
              <p>
                Familiarity with HTML and CSS is helpful but not required — key
                concepts will be reviewed when needed.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              What You’ll Need
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 text-base">
              <li>
                A computer (Windows, macOS, or Linux) with an internet
                connection.
              </li>
              <li>A modern web browser (like Chrome or Firefox).</li>
              <li>A free code editor such as Visual Studio Code.</li>
              <li>
                Willingness to practice, experiment, and learn by building real
                projects.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bold text-3xl lg:text-4xl tracking-wide">
              What You’ll Achieve by the End
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 text-base">
              <li>
                Understand and write modern JavaScript code using variables,
                functions, objects, and arrays.
              </li>
              <li>
                Build interactive websites using DOM manipulation and event
                handling.
              </li>
              <li>
                Work confidently with asynchronous code using Promises and
                async/await.
              </li>
              <li>
                Apply JavaScript to solve real-world problems and complete
                hands-on projects.
              </li>
              <li>
                Be fully prepared to move into advanced frontend frameworks like
                React or backend tools like Node.js.
              </li>
            </ul>
          </section>
        </main>
      </div>
      <div className="space-y-5">
        <h1 className="font-medium text-2xl md:text-3xl ">Related course</h1>
        <CourseCard />
      </div>
    </div>
  );
}
