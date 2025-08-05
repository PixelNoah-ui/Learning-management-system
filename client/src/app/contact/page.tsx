import Image from "next/image";
import { PhoneIcon, MailIcon, MapPinIcon } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-12 bg-background text-foreground">
      <div className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center">
        <Image
          src="/contact-illustration.svg" // 👉 Replace with your actual image
          alt="Contact Us"
          width={400}
          height={400}
          className="rounded-xl shadow-md"
        />
      </div>

      <div className="w-full md:w-1/2 space-y-6 px-6">
        <h2 className="text-3xl font-bold">Get in Touch</h2>
        <p className="text-muted-foreground">
          Have questions, feedback, or just want to say hello? We&apos;re here
          to help!
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <PhoneIcon className="w-5 h-5 text-primary" />
            <span className="text-sm">+251911477218</span>
          </div>
          <div className="flex items-center gap-3">
            <MailIcon className="w-5 h-5 text-primary" />
            <span className="text-sm">pixelnoah8@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPinIcon className="w-5 h-5 text-primary" />
            <span className="text-sm">123 Addis-Ababa ,Jemoo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
