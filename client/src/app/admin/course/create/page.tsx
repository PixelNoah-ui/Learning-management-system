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
import useCreateCourse from "@/hooks/useCreateCourse";
import SpinnerMIni from "@/components/Spinnermini";
import { Plus } from "lucide-react";

export default function CreateCourse() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8">
      <div className="space-y-6 text-center">
        <h1 className="text-primary text-3xl font-bold">Create Course</h1>
        <div className="flex items-center justify-center gap-4">
          <div className="relative flex flex-col items-center">
            <div className="bg-primary flex h-12 w-12 items-center justify-center rounded-full">
              <span className="text-background font-semibold">1</span>
            </div>
            <span className="text-muted-foreground absolute -bottom-6 text-sm">
              Course
            </span>
          </div>
          <div className="bg-primary h-[3px] w-16 rounded sm:w-32" />
          <div className="relative flex flex-col items-center">
            <div className="bg-border flex h-12 w-12 items-center justify-center rounded-full">
              <span className="text-muted-foreground text-xl font-semibold">
                2
              </span>
            </div>
            <span className="text-muted-foreground absolute -bottom-6 text-sm">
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

export type FormData = {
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
  requirements: string[];
};

function CreateCourseForm() {
  const { mutateCourse, isPending } = useCreateCourse();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormData>({
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray<FormData>({
    control,
    name: "whatYouWillLearn",
  });

  const {
    fields: requirementFields,
    append: appendRequirement,
    remove: removeRequirement,
  } = useFieldArray<FormData>({
    control,
    name: "requirements",
  });

  function onSubmit(data: FormData) {
    mutateCourse(data);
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
          <p className="text-destructive text-sm">{errors.title.message}</p>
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
          <p className="text-destructive text-sm">{errors.slug.message}</p>
        )}
      </div>
      <div className="flex w-full flex-col items-center gap-4 sm:flex-row">
        <div className="w-full basis-2/4 space-y-2.5">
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
                <SelectTrigger className="w-full max-w-72 rounded-none">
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
        <div className="w-full basis-2/4 space-y-2.5">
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
                <SelectTrigger className="mt-2 w-full max-w-72 rounded-none">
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
            <p className="text-destructive text-sm">
              {errors.isPopular.message}
            </p>
          )}
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-4 sm:flex-row">
        {" "}
        <div className="w-full basis-2/6 space-y-2.5">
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
                <SelectTrigger className="w-full max-w-72 rounded-none">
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
            <p className="text-destructive text-sm">
              {errors.language.message}
            </p>
          )}
        </div>
        <div className="w-full basis-2/6 space-y-2.5">
          <Label>CoverImags</Label>
          <div className="flex items-center gap-2">
            <Input
              type="text"
              placeholder="Insert coverimage Link"
              {...register("coverImage", {
                required: "Cover image is required",
                pattern: {
                  value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp|svg))$/i,
                  message:
                    "Enter a valid image URL (png, jpg, jpeg, gif, webp, svg)",
                },
              })}
            />
          </div>
          {errors.coverImage && (
            <p className="text-destructive text-sm">
              {errors.coverImage.message}
            </p>
          )}
        </div>
        <div className="w-full basis-2/6 space-y-2.5">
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
            <p className="text-destructive text-sm">{errors.price.message}</p>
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
          <p className="text-destructive text-sm">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6 sm:flex-row">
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
                <SelectTrigger className="w-full rounded-none">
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
            <p className="text-destructive text-sm">{errors.level.message}</p>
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
            <p className="text-destructive text-sm">
              {errors.videoUrl.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label>What You Will Learn in this Course</Label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center">
            <Input
              placeholder="Enter learning outcome..."
              className="flex-grow rounded-none"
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
          <p className="text-destructive text-sm">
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
          <p className="text-destructive text-sm">
            {errors.requirements.message}
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-none font-medium md:w-auto"
          disabled={isSubmitting || !isValid}
        >
          {isPending ? <SpinnerMIni /> : "Continue to Module"}
        </Button>
      </div>
    </form>
  );
}
