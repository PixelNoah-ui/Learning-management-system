"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";

export default function page() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <div className="space-y-6 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Create Module and Lesson{" "}
        </h1>
        <div className="flex items-center justify-center gap-4">
          <div className="relative flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-background font-semibold">2</span>
            </div>
            <span className="absolute -bottom-6 text-sm text-muted-foreground">
              Modules
            </span>
          </div>
          <div className="h-[3px] w-16 sm:w-32 bg-primary rounded" />
          <div className="relative flex flex-col items-center">
            <div className="h-12 w-12 rounded-full bg-border flex items-center justify-center">
              <span className="text-xl text-muted-foreground font-semibold">
                3
              </span>
            </div>
            <span className="absolute -bottom-6 text-sm text-muted-foreground">
              Finish
            </span>
          </div>
        </div>
      </div>
      <div className="pt-12">
        <ModuleLessonCreator />
      </div>
    </div>
  );
}
type lessons = {
  title: string;
  timestamp: string;
  lessonUrl: string;
};

type Module = {
  sectionTitle: string;
  videoUrl: string;
  lessons: lessons[];
};

function ModuleLessonCreator() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<Module>();
  const [module, setModule] = useState<Module[]>([]);
  const [moduleForm, setModuleForm] = useState<Module>({
    sectionTitle: "",
    videoUrl: "",
    lessons: [{ title: "", timestamp: "", lessonUrl: "" }],
  });

  function onSubmit(data: Module) {
    console.log(data);
  }
  return (
    <form
      className="max-w-5xl mx-auto space-y-5"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col md:flex-row gap-4">
        <div className="space-y-2 basis-2/4">
          <Label>SectionTitle</Label>
          <Input
            type="text"
            placeholder="eg. Module 1: CSS Basics Overview"
            className="rounded-none"
            {...register("sectionTitle", {
              required: "Thia field is required",
            })}
          />
          {errors.sectionTitle && (
            <p className="text-sm text-destructive">
              {errors.sectionTitle.message}
            </p>
          )}
        </div>
        <div className="space-y-2 basis-2/4">
          <Label>VideoUrl</Label>
          <Input
            type="text"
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
      <div className="space-y-2 flex flex-col">
        {moduleForm.lessons.map((lesson, i) => (
          <div
            key={i}
            className="flex  gap-3 flex-col md:grid md:grid-cols-2 lg:grid-cols-3 "
          >
            <div className="space-y-2 basis-1/3">
              <Label>Title</Label>
              <Input
                type="text"
                placeholder="eg. CSS Basics Overview"
                value={lesson.title}
                className="rounded-none"
                {...register(`lessons.${i}.title`, {
                  required: "This field is required",
                })}
              />
              {errors.lessons?.[i]?.title && (
                <p className="text-destructive text-sm">
                  {errors.lessons?.[i].title.message}
                </p>
              )}
            </div>
            <div className="space-y-2 basis-1/3">
              <Label>TimeStamp</Label>
              <Input
                type="text"
                placeholder="eg. 17:42–44:39"
                value={lesson.timestamp}
                className="rounded-none"
                {...register(`lessons.${i}.timestamp`, {
                  required: "This filed is required",
                })}
              />
              {errors.lessons?.[i]?.timestamp && (
                <p className="text-sm text-destructive">
                  {errors.lessons[i]?.timestamp.message}
                </p>
              )}
            </div>
            <div className="space-y-2 basis-1/3">
              <Label>Lesson Url</Label>
              <Input
                type="text"
                placeholder="eg. https://youtu.be/G3e-cpL7ofc?start=1062&end=2679"
                value={lesson.lessonUrl}
                className="rounded-none"
                {...register(`lessons.${i}.lessonUrl`, {
                  required: "Lesson URL is required",
                  pattern: {
                    value:
                      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/,
                    message: "Enter a valid YouTube URL",
                  },
                })}
              />
              {errors.lessons?.[i]?.lessonUrl && (
                <p className="text-sm text-destructive">
                  {errors.lessons?.[i]?.lessonUrl.message}
                </p>
              )}
            </div>
          </div>
        ))}
        {moduleForm.lessons.length > 1 && (
          <>
            <div className="flex justify-end">
              <Button
                type="button"
                variant="destructive"
                className="cursor-pointer bg-destructive text-background"
              >
                Remove
              </Button>
            </div>
            <div className="h-[2px] bg-border" />{" "}
          </>
        )}
      </div>
      <div className="flex gap-2.5">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer rounded-none"
        >
          <Plus /> Add Lesson
        </Button>
        <Button type="button" className="cursor-pointer rounded-none">
          <Plus /> Add Module
        </Button>
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          className="rounded-none px-15 text-background font-medium text-xl cursor-pointer"
        >
          Finish
        </Button>
      </div>
    </form>
  );
}

//   // type Lesson = {
//   title: string;
//   timestamp: string;
//   lessonUrl: string;
// };

// type Module = {
//   sectionTitle: string;
//   startTime: string;
//   endTime: string;
//   videoUrl: string;
//   lessons: Lesson[];
// };
// function ModuleLessonCreator() {
//   const [modules, setModules] = useState<Module[]>([]);
//   const [moduleForm, setModuleForm] = useState<Module>({
//     sectionTitle: "",
//     startTime: "",
//     endTime: "",
//     videoUrl: "",
//     lessons: [{ title: "", timestamp: "", lessonUrl: "" }],
//   });

//   // Handle field changes
//   const handleModuleChange = (field: keyof Module, value: string) => {
//     setModuleForm((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleLessonChange = (
//     index: number,
//     field: keyof Lesson,
//     value: string
//   ) => {
//     setModuleForm((prev) => {
//       const newLessons = [...prev.lessons];
//       newLessons[index][field] = value;
//       return { ...prev, lessons: newLessons };
//     });
//   };

//   const addLessonField = () => {
//     setModuleForm((prev) => ({
//       ...prev,
//       lessons: [...prev.lessons, { title: "", timestamp: "", lessonUrl: "" }],
//     }));
//   };

//   const removeLessonField = (index: number) => {
//     setModuleForm((prev) => ({
//       ...prev,
//       lessons: prev.lessons.filter((_, i) => i !== index),
//     }));
//   };

//   const addModule = () => {
//     setModules((prev) => [...prev, moduleForm]);
//     setModuleForm({
//       sectionTitle: "",
//       startTime: "",
//       endTime: "",
//       videoUrl: "",
//       lessons: [{ title: "", timestamp: "", lessonUrl: "" }],
//     });
//   };

//   const finish = () => {
//     console.log("Final Data:", modules);
//     // send `modules` to backend
//   // };
