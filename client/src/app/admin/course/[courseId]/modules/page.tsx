"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus, Trash } from "lucide-react";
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

  function handleModuleChange(filed: keyof Module, value: string) {
    setModuleForm((prev) => ({ ...prev, [filed]: value }));
  }

  function handleLessonChange(
    field: keyof lessons,
    index: number,
    value: string
  ) {
    setModuleForm((prev) => {
      const updatedLessons = [...prev.lessons];
      updatedLessons[index] = {
        ...updatedLessons[index],
        [field]: value,
      };
      return { ...prev, lessons: updatedLessons };
    });
  }

  function handleAddLesson() {
    setModuleForm((prev) => ({
      ...prev,
      lessons: [...prev.lessons, { title: "", timestamp: "", lessonUrl: "" }],
    }));
  }

  function removeLesson(i: number) {
    setModuleForm((prev) => ({
      ...prev,
      lessons: prev.lessons.filter((_, index) => index !== i),
    }));
  }

  function handleAddModules() {
    setModule((prev) => [...prev, moduleForm]);
    setModuleForm({
      sectionTitle: "",
      videoUrl: "",
      lessons: [{ title: "", timestamp: "", lessonUrl: "" }],
    });
  }

  function onSubmit() {
    console.log(module);
  }

  function handleSubmitModule() {
    setModule((prev) => [...prev, moduleForm]);
    setModuleForm({
      sectionTitle: "",
      videoUrl: "",
      lessons: [{ title: "", timestamp: "", lessonUrl: "" }],
    });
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
            value={moduleForm.sectionTitle}
            {...register("sectionTitle", {
              required: "Thia field is required",
              onChange: (e) =>
                handleModuleChange("sectionTitle", e.target.value),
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
            value={moduleForm.videoUrl}
            className="rounded-none"
            {...register("videoUrl", {
              required: "Video URL is required",
              onChange: (e) => handleModuleChange("videoUrl", e.target.value),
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
            className="flex flex-col md:flex-row gap-2 md:items-center"
          >
            <div className="space-y-2 flex-1">
              <Label>Title</Label>
              <Input
                type="text"
                placeholder="eg. CSS Basics Overview"
                value={lesson.title}
                className="rounded-none"
                {...register(`lessons.${i}.title`, {
                  required: "This field is required",
                  onChange: (e) =>
                    handleLessonChange("title", i, e.target.value),
                })}
              />
              {errors.lessons?.[i]?.title && (
                <p className="text-destructive text-sm">
                  {errors.lessons?.[i].title.message}
                </p>
              )}
            </div>
            <div className="space-y-2 flex-1">
              <Label>TimeStamp</Label>
              <Input
                type="text"
                placeholder="eg. 17:42–44:39"
                value={lesson.timestamp}
                className="rounded-none"
                {...register(`lessons.${i}.timestamp`, {
                  required: "This field is required",
                  onChange: (e) =>
                    handleLessonChange("timestamp", i, e.target.value),
                })}
              />
              {errors.lessons?.[i]?.timestamp && (
                <p className="text-sm text-destructive">
                  {errors.lessons[i]?.timestamp.message}
                </p>
              )}
            </div>
            <div className="space-y-2 flex-1">
              <Label>Lesson Url</Label>
              <Input
                placeholder="eg. https://youtu.be/G3e-cpL7ofc?start=1062&end=2679"
                value={lesson.lessonUrl}
                className="rounded-none"
                {...register(`lessons.${i}.lessonUrl`, {
                  required: "Lesson URL is required",
                  onChange: (e) =>
                    handleLessonChange("lessonUrl", i, e.target.value),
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
            <div className="flex items-center justify-center w-10 md:mt-3.5">
              <Trash
                className="text-destructive cursor-pointer"
                onClick={() => removeLesson(i)}
              />
            </div>
            <div className="h-[2px] bg-border" />
          </div>
        ))}
      </div>
      <div className="flex gap-2.5">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer rounded-none"
          onClick={handleAddLesson}
        >
          <Plus /> Add Lesson
        </Button>
        <Button
          type="button"
          className="cursor-pointer rounded-none"
          onClick={handleAddModules}
        >
          <Plus /> Add Module
        </Button>
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          onClick={handleSubmitModule}
          className="rounded-none px-15 text-background font-medium text-xl cursor-pointer"
        >
          Publish
        </Button>
      </div>
    </form>
  );
}
