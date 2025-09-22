"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Controller, useFieldArray, useForm } from "react-hook-form";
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
import { File, Plus } from "lucide-react";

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
  description: string;
  slug: string;
  category: string;
  level: string;
  videoUrl: string;
  whatYouWillLearn: string[];
  isPopular?: "true" | "false";
  language?: string;
  coverImage?: FileList;
  price?: number;
  requirements?: string[];
};

function CreateCourseForm() {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormData>({
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray<
    FormData,
    "whatYouWillLearn"
  >({
    control,
    name: "whatYouWillLearn",
  });

  const {
    fields: requirementFields,
    append: appendRequirement,
    remove: removeRequirement,
  } = useFieldArray<FormData, "requirements">({
    control,
    name: "requirements",
  });

  function onSubmit(data: FormData) {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      const value = data[key as keyof FormData];

      if (Array.isArray(value)) {
        value.forEach((item) => formData.append(key, item));
      } else if (
        key === "coverImage" &&
        value instanceof FileList &&
        value.length > 0
      ) {
        // Append the name of the file instead of the file itself
        const file = value[0]; // Get the first file
        formData.append("coverImage", file.name); // Append the file name
      } else if (typeof value === "string" || typeof value === "number") {
        // Append only strings and numbers
        formData.append(key, value.toString()); // Convert number to string
      }
    });
    console.log("Form Data Entries:", formData);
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
      <div className="flex items-center w-full  flex-col md:flex-row gap-4">
        <div className="space-y-2.5 basis-2/4">
          <Label>Category</Label>
          <Controller
            name="category"
            control={control}
            rules={{ required: "Course category is required" }}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(value)}
                value={field.value}
              >
                <SelectTrigger className="rounded-none max-w-72 w-full">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web-development">
                    Web Development
                  </SelectItem>
                  <SelectItem value="data-science">Data Science</SelectItem>
                  <SelectItem value="machine-learning">
                    AI & Machine Learning
                  </SelectItem>
                  <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && (
            <p className="text-destructive text-sm">
              {errors.category.message}
            </p>
          )}
        </div>
        <div className="space-y-2.5 basis-2/4 ">
          <Label>Is this course popular?</Label>
          <Controller
            name="isPopular"
            control={control}
            rules={{ required: "This field is required" }}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(value)}
                value={field.value}
              >
                <SelectTrigger className="rounded-none max-w-72 w-full mt-2">
                  <SelectValue placeholder="Is this course popular?" />
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </SelectTrigger>
              </Select>
            )}
          />
          {errors.isPopular && (
            <p className="text-sm text-destructive">
              {errors.isPopular.message}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center w-full  flex-col md:flex-row gap-4">
        {" "}
        <div className="space-y-2.5 basis-2/6">
          <Label>Language</Label>
          <Controller
            name="language"
            control={control}
            rules={{ required: "Language is required" }}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(value)}
                value={field.value}
              >
                <SelectTrigger className="rounded-none max-w-72 w-full">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                  <SelectItem value="German">German</SelectItem>
                  <SelectItem value="Chinese">Chinese</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.language && (
            <p className="text-sm text-destructive">
              {errors.language.message}
            </p>
          )}
        </div>
        <div className="space-y-2.5 basis-2/6">
          <Label>CoverImags</Label>
          <div className="flex items-center gap-2">
            <File />
            <Input
              type="file"
              accept="image/*"
              className="rounded-none cursor-pointer"
              {...register("coverImage", {
                required: "Cover image is required",
                validate: (value) => {
                  if (value?.length === 0) return "Please select an image";
                  const file = value?.[0];
                  if (!file?.type.startsWith("image/")) {
                    return "Selected file must be an image";
                  }
                  if (file.size > 5 * 1024 * 1024) {
                    return "Image size should not exceed 5MB";
                  }
                  return true;
                },
              })}
            />
          </div>
          {errors.coverImage && (
            <p className="text-sm text-destructive">
              {errors.coverImage.message}
            </p>
          )}
        </div>
        <div className="space-y-2.5 basis-2/6 ">
          <Label>Price</Label>
          <Input
            type="number"
            placeholder="e.g. 49.99"
            className="rounded-none"
            {...register("price", {
              required: "Price is required",
              min: {
                value: 0,
                message: "Price cannot be negative",
              },
              max: {
                value: 3000,
                message: "Price cannot exceed $1000",
              },
            })}
          />
          {errors.price && (
            <p className="text-sm text-destructive">{errors.price.message}</p>
          )}
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea
          rows={4}
          placeholder="Briefly describe what this course is about..."
          className="rounded-none"
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 50,
              message: "Description should be at least 50 characters long",
            },
          })}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 space-y-1.5">
          <Label>Level</Label>
          <Controller
            name="level"
            control={control}
            rules={{ required: "Course level required" }}
            render={({ field }) => (
              <Select
                onValueChange={(value) => field.onChange(value)}
                value={field.value}
              >
                <SelectTrigger className="rounded-none  w-full">
                  <SelectValue placeholder="Select the course level" />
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
            )}
          />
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

      <div className="space-y-2 ">
        <Label>What You Will Learn in this Course</Label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center ">
            <Input
              placeholder="Enter learning outcome..."
              className="rounded-none flex-grow"
              {...register(`whatYouWillLearn.${index}`, {
                required: "This outcome cannot be empty",
                minLength: {
                  value: 10,
                  message:
                    "whatYouWillLearn should be at least 10 characters long",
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
          + Add whatYouWillLearn.
        </Button>
        {errors.whatYouWillLearn && (
          <p className="text-sm text-destructive">
            {errors.whatYouWillLearn.message ||
              "Please fill all whatYouWillLearn"}
          </p>
        )}
      </div>
      <div className="space-y-2.5">
        <Label>Requirement for this course</Label>
        {requirementFields.map((fields, index) => (
          <div key={fields.id} className="flex items-center gap-0">
            <Input
              placeholder="Enter course requirements"
              className="rounded-none"
              {...register(`requirements.${index}`, {
                required: "This field is required",
                minLength: {
                  value: 20,
                  message: "Requirement should be at least 20 character long",
                },
              })}
            />
            {requirementFields.length > 1 && (
              <Button
                className="rounded-none"
                type="button"
                variant="destructive"
                onClick={() => removeRequirement(index)}
              >
                Remove
              </Button>
            )}
          </div>
        ))}
        <Button
          className="rounded-none"
          variant="outline"
          type="button"
          onClick={() => appendRequirement("")}
        >
          <Plus /> Add Requirement
        </Button>
        {errors.requirements && (
          <p className="text-sm text-destructive">
            {errors.requirements.message}
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          className="rounded-none cursor-pointer font-medium md:w-auto"
          disabled={isSubmitting || !isValid}
        >
          Continue to Modules
        </Button>
      </div>
    </form>
  );
}
