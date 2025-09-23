import FeatureCourse from "@/Home/FeatureCourse";
import Hero from "../Home/Hero";
import HowItWorks from "@/Home/HowItWorks";
import Instructors from "@/Home/Instructors";

export default function Page() {
  return (
    <div className="space-y-10">
      <Hero />
      <FeatureCourse />
      <HowItWorks />
      <Instructors />
    </div>
  );
}
