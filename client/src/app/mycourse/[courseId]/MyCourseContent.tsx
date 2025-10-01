"use client";

import { courseType, LessonType } from "@/type/courseType";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FileIcon, MenuIcon, TimerIcon } from "lucide-react";
import { useState } from "react";

interface MyCourseContentProps {
  course: courseType;
}

export function MyCourseContent({ course }: MyCourseContentProps) {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [currentLesson, setCurrentLesson] = useState<LessonType | null>(
    course.modules[0]?.lessons[0] || null,
  );

  const getEmbedUrl = (url: string) => {
    const urlObj = new URL(url);
    const videoId = urlObj.pathname.split("/").pop();
    const start = urlObj.searchParams.get("start") || "0";
    const end = urlObj.searchParams.get("end");

    let embedUrl = `https://www.youtube.com/embed/${videoId}?start=${start}`;
    if (end) embedUrl += `&end=${end}`;
    embedUrl += "&autoplay=0&controls=1&rel=0";

    console.log("Constructed Embed URL:", embedUrl);
    return embedUrl;
  };

  const Sidebar = (
    <div className="flex h-full flex-col">
      <div className="bg-border px-4 py-6 text-center">
        <h2 className="text-2xl font-bold">{course.title}</h2>
      </div>

      <ScrollArea className="flex-1 overflow-y-auto px-4">
        <Accordion type="multiple" className="w-full">
          {course.modules.map((module, i) => (
            <AccordionItem value={module.sectionTitle} key={i}>
              <AccordionTrigger className="text-lg font-medium">
                {module.sectionTitle}
              </AccordionTrigger>
              {module.lessons.map((lesson, j) => (
                <AccordionContent
                  key={j}
                  className="border-border flex cursor-pointer items-center justify-between border-b py-3"
                  onClick={() => setCurrentLesson(lesson)}
                >
                  <div className="flex items-center gap-3">
                    <FileIcon className="text-primary" />
                    <div>
                      <div className="font-medium">{lesson.title}</div>
                      <div className="text-muted-foreground flex items-center gap-1 text-sm">
                        <TimerIcon size={14} />{" "}
                        <span>{lesson.duration} min</span>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              ))}
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollArea>
    </div>
  );

  return (
    <div className="mx-auto flex h-screen max-w-7xl flex-col gap-4 px-4 py-6 lg:flex-row lg:px-10">
      <Sheet open={openSidebar} onOpenChange={setOpenSidebar}>
        <SheetTrigger className="text-primary flex items-center gap-2 rounded-md border px-4 py-2 lg:hidden">
          <MenuIcon /> Course Menu
        </SheetTrigger>
        <SheetContent side="left" className="w-[85vw] max-w-sm">
          <SheetHeader>
            <SheetTitle>{course.title}</SheetTitle>
          </SheetHeader>
          <div className="h-full">{Sidebar}</div>
        </SheetContent>
      </Sheet>

      <aside className="border-border hidden h-full basis-1/3 border-r lg:block">
        {Sidebar}
      </aside>

      <div className="h-[400px] flex-1 rounded-lg border md:sticky md:top-25">
        {currentLesson ? (
          <iframe
            src={getEmbedUrl(currentLesson.lessonUrl)}
            title={currentLesson.title}
            className="h-full w-full"
            frameBorder="0"
            allowFullScreen
          />
        ) : (
          <div className="text-muted-foreground flex h-full w-full items-center justify-center">
            No lesson selected
          </div>
        )}
      </div>
    </div>
  );
}
