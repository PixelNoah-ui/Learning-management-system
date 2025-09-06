"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { useSendEmail } from "@/hooks/useSendEmail";
import { Loader2 } from "lucide-react";

export type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  department: string;
  years: string;
  message: string;
};
export default function ContactPage() {
  const { mutate, isPending } = useSendEmail();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<ContactFormValues>();

  function onSubmit(data: ContactFormValues) {
    mutate(data, {
      onSuccess: () => reset(),
    });
  }
  return (
    <section className="max-w-7xl mx-auto px-5 py-10 ">
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl">
          Get in Touch
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Have questions, feedback, or just want to say hello? Fill the form
          below and we&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="relative w-full h-96 md:h-full rounded-none overflow-hidden shadow-lg">
          <Image
            src="/admin.jpg"
            alt="Admin"
            fill
            className="object-cover duration-300"
          />
        </div>

        <div className="border px-6 w-full  space-y-6 py-4">
          <h2 className="text-2xl font-bold text-center md:text-left text-primary">
            Send us a message
          </h2>
          <form className="space-y-4 " onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-1">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                className="rounded-none"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
              />
              {errors.name && (
                <p className="text-destructive text-sm">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                className="rounded-none"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-destructive text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="phone">Phone(optional)</Label>
              <Input
                id="phone"
                type="tel"
                className="rounded-none"
                {...register("phone")}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                type="text"
                placeholder="Software-engineering"
                className="rounded-none"
                {...register("department", {
                  required: "Department is required",
                })}
              />
              {errors.department && (
                <p className="text-destructive text-sm">
                  {errors.department.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="years">Years of Experience</Label>

              <Controller
                control={control}
                name="years"
                rules={{ required: "Years of experience is required" }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="rounded-none max-w-3xs w-full">
                      <SelectValue placeholder="Select Years" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year} {year === 1 ? "year" : "years"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.years && (
                <p className="text-destructive text-sm">
                  {errors.years.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Your message..."
                className="resize-none h-32 rounded-none"
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters",
                  },
                })}
              />
              {errors.message && (
                <p className="text-destructive text-sm">
                  {errors.message.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full mt-4 rounded-none">
              {isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin text-background" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
