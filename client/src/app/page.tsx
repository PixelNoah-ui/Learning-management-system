import FeatureCourse from "@/Home/FeatureCourse";
import Hero from "../Home/Hero";
import HowItWorks from "@/Home/HowItWorks";
import Instructors from "@/Home/Instructors";
import Testimonial from "@/Home/Testimonial";
import CallToAction from "@/Home/CallToAction";

export default function Page() {
  return (
    <div className="space-y-10">
      <Hero />
      <FeatureCourse />
      <HowItWorks />
      <Instructors />
      <Testimonial />
      <CallToAction />s
    </div>
  );
}
