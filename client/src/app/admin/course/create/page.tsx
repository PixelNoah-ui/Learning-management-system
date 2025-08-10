"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFieldArray, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function CreateCourse() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div className="space-y-6 text-center">
        <h1 className="text-3xl font-bold text-primary">Create Course</h1>
        <div className="flex items-center justify-center gap-4">
          <div className="relative flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-background font-semibold">1</span>
            </div>
            <span className="absolute -bottom-6 text-sm text-muted-foreground">
              Course
            </span>
          </div>
          <div className="h-[3px] w-16 sm:w-32 bg-primary rounded" />
          <div className="relative flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-border flex items-center justify-center">
              <span className="text-xl text-muted-foreground font-semibold">
                2
              </span>
            </div>
            <span className="absolute -bottom-6 text-sm text-muted-foreground">
              Module
            </span>
          </div>
        </div>
      </div>

      <div>
        <CreateCourseForm />
      </div>
    </div>
  );
}

type FormData = {
  title: string;
  descriptions: string;
  slug: string;
  level: string;
  videoUrl: string;
  outComes: string[];
};

function CreateCourseForm() {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,

    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      outComes: [
        "Understand and apply semantic HTML tags",
        "Style pages using CSS fundamentals and advanced layout techniques",
        "Use Chrome DevTools and manage layout with box model concepts",
        "Implement flexbox and grid for responsive design",
        "Complete a full website project from scratch",
      ],
      level: "Beginner",
    },
  });

  const { fields, append, remove } = useFieldArray<FormData>({
    control,
    name: "outComes",
  });

  const levelValue = watch("level"); // Watch the level field value

  function onSubmit(data: FormData) {
    console.log(data);
    router.push("/admin/course/25325/modules");
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-1.5">
        <Label>Title</Label>
        <Input
          placeholder="e.g. Learn Tailwind CSS from Scratch"
          className="rounded-none"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Slug</Label>
        <Input
          placeholder="e.g. tailwind-css-course"
          className="rounded-none"
          {...register("slug", {
            required: "Course slug is required",
            pattern: {
              value: /^[a-z0-9-]+$/,
              message:
                "Slug can only contain lowercase letters, numbers, and hyphens",
            },
          })}
        />
        {errors.slug && (
          <p className="text-sm text-destructive">{errors.slug.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea
          rows={4}
          placeholder="Briefly describe what this course is about..."
          className="rounded-none"
          {...register("descriptions", {
            required: "Description is required",
            minLength: {
              value: 50,
              message: "Description should be at least 50 characters long",
            },
          })}
        />
        {errors.descriptions && (
          <p className="text-sm text-destructive">
            {errors.descriptions.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 space-y-1.5">
          <Label>Level</Label>
          <Select
            onValueChange={(value) =>
              setValue("level", value, { shouldValidate: true })
            }
            value={levelValue}
          >
            <SelectTrigger
              className="w-full rounded-none"
              defaultValue="Beginner"
            >
              <SelectValue placeholder="Select a level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
              <SelectItem value="Beginner to Advanced">
                Beginner to Advanced
              </SelectItem>
            </SelectContent>
          </Select>
          {errors.level && (
            <p className="text-sm text-destructive">{errors.level.message}</p>
          )}
        </div>
        <div className="flex-1 space-y-1.5">
          <Label>Video URL</Label>
          <Input
            placeholder="e.g. https://youtu.be/video-id"
            className="rounded-none"
            {...register("videoUrl", {
              required: "Video URL is required",
              pattern: {
                value: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/,
                message: "Enter a valid YouTube URL",
              },
            })}
          />
          {errors.videoUrl && (
            <p className="text-sm text-destructive">
              {errors.videoUrl.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2 space-y-1.5">
        <Label>What You Will Learn in this Course</Label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center ">
            <Input
              placeholder="Enter learning outcome..."
              className="rounded-none flex-grow"
              {...register(`outComes.${index}`, {
                required: "This outcome cannot be empty",
                minLength: {
                  value: 10,
                  message: "Outcome should be at least 10 characters long",
                },
              })}
            />
            {fields.length > 1 && (
              <Button
                type="button"
                variant="destructive"
                onClick={() => remove(index)}
                className="rounded-none"
              >
                Remove
              </Button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          className="rounded-none"
          onClick={() => append("")}
        >
          + Add Outcome
        </Button>
        {errors.outComes && (
          <p className="text-sm text-destructive">
            {errors.outComes.message || "Please fill all outcomes"}
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          className="rounded-none cursor-pointer font-medium md:w-auto"
          disabled={Object.keys(errors).length > 0}
        >
          Continue to Modules
        </Button>
      </div>
    </form>
  );
}
