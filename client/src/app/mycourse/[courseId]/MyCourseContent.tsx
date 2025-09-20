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
    course.modules[0]?.lessons[0] || null
  );

  const getEmbedUrl = (url: string) => {
    const urlObj = new URL(url);
    const videoId = urlObj.pathname.split("/").pop();
    const start = urlObj.searchParams.get("start") || "0"; // Default to 0 if not provided
    const end = urlObj.searchParams.get("end"); // No default for end

    // Construct the embed URL
    let embedUrl = `https://www.youtube.com/embed/${videoId}?start=${start}`;
    if (end) embedUrl += `&end=${end}`;
    embedUrl += "&autoplay=0&controls=1&rel=0"; // Additional parameters for player behavior

    console.log("Constructed Embed URL:", embedUrl); // For debugging
    return embedUrl;
  };

  const Sidebar = (
    <div className="flex flex-col h-full">
      <div className="py-6 px-4 text-center bg-border">
        <h2 className="text-2xl font-bold">{course.title}</h2>
      </div>

      <ScrollArea className="flex-1 px-4 overflow-y-auto">
        <Accordion type="multiple" className="w-full">
          {course.modules.map((module, i) => (
            <AccordionItem value={module.sectionTitle} key={i}>
              <AccordionTrigger className="font-medium text-lg">
                {module.sectionTitle}
              </AccordionTrigger>
              {module.lessons.map((lesson, j) => (
                <AccordionContent
                  key={j}
                  className="flex justify-between items-center py-3 border-b border-border cursor-pointer"
                  onClick={() => setCurrentLesson(lesson)}
                >
                  <div className="flex items-center gap-3">
                    <FileIcon className="text-primary" />
                    <div>
                      <div className="font-medium">{lesson.title}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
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
    <div className="flex flex-col lg:flex-row max-w-7xl mx-auto gap-4 px-4 lg:px-10 py-6 h-screen">
      {/* Mobile Sidebar */}
      <Sheet open={openSidebar} onOpenChange={setOpenSidebar}>
        <SheetTrigger className="lg:hidden flex items-center gap-2 text-primary border px-4 py-2 rounded-md">
          <MenuIcon /> Course Menu
        </SheetTrigger>
        <SheetContent side="left" className="w-[85vw] max-w-sm">
          <SheetHeader>
            <SheetTitle>{course.title}</SheetTitle>
          </SheetHeader>
          <div className="h-full">{Sidebar}</div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block basis-1/3 h-full border-r border-border">
        {Sidebar}
      </aside>

      {/* Video Player */}
      <div className="flex-1 border md:sticky md:top-25 rounded-lg h-[400px]">
        {currentLesson ? (
          <iframe
            src={getEmbedUrl(currentLesson.lessonUrl)}
            title={currentLesson.title}
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No lesson selected
          </div>
        )}
      </div>
    </div>
  );
}
