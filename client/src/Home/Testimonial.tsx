import { getTestimonials } from "@/app/api/getTestimonials";
import Image from "next/image";
import { Quote } from "lucide-react";

export default async function Testimonial() {
  const testimonials = await getTestimonials();
  if (!testimonials.length) return;

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-5 py-10">
      <h1 className="text-center text-2xl font-bold md:text-3xl lg:text-4xl">
        What our <span className="text-primary">students say&apos;s</span>
      </h1>
      <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial._id}
            className="bg-background relative flex flex-col items-center space-y-4 rounded-2xl border px-8 py-12 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="bg-primary absolute -top-6 left-1/2 -translate-x-1/2 rounded-full p-2 shadow-md">
              <Quote className="h-6 w-6 text-white" />
            </div>
            <div className="border-primary relative h-20 w-20 overflow-hidden rounded-full border-4 shadow-md">
              <Image src={testimonial.image} alt={testimonial.name} fill />
            </div>
            <p className="text-muted-foreground text-center text-lg italic">
              &quot;{testimonial.text}&quot;
            </p>
            <div className="text-center">
              <h1 className="text-lg font-bold">{testimonial.name}</h1>
              <p className="text-primary text-sm">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
