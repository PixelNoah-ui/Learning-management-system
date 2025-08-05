"use client";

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

const courseData = {
  title: "From Zero to Hero with Node.js",
  sections: [
    {
      title: "SECTION 1: BASIC NODEJS",
      progress: 1,
      lessons: [
        {
          title: "Node.js – Introduction",
          duration: "50 min",
          completed: true,
        },
        {
          title: "Node.js – Environment Setup",
          duration: "25 min",
          completed: false,
        },
        { title: "Node.js – Packaging", duration: "20 min", completed: false },
      ],
    },
    {
      title: "SECTION 2: ADVANCED NODEJS",
      progress: 0,
      lessons: [
        {
          title: "Node.js – Utility Modules",
          duration: "20 min",
          completed: false,
        },
        { title: "Node.js – Web Module", duration: "30 min", completed: false },
      ],
    },
  ],
};

export default function MYCoursePage() {
  const [open, setOpen] = useState(false);

  const SidebarContent = (
    <div className="py-2">
      <div className="py-8 text-center bg-border">
        <h1 className="text-2xl px-6 text-muted-foreground font-bold lg:text-3xl">
          {courseData.title}
        </h1>
      </div>
      <ScrollArea className="px-4 h-screen">
        <Accordion type="multiple" className="w-full z-10">
          {courseData.sections.map((section, i) => (
            <AccordionItem value={section.title} key={i}>
              <AccordionTrigger className="font-medium text-xl">
                {section.title}
              </AccordionTrigger>
              {section.lessons.map((lesson, j) => (
                <AccordionContent
                  className="flex justify-between gap-3 py-4 border-b-2 border-border"
                  key={j}
                >
                  <div className="flex gap-4 w-fit">
                    <div className="flex gap-1.5 text-primary">
                      <FileIcon />
                      {i + 1}.{j + 1}
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="font-medium text-[18px]">
                        {lesson.title}
                      </div>
                      <div className="flex items-center text-muted-foreground text-sm gap-2">
                        <TimerIcon size={15} />
                        <span>{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full border-3 border-primary"></div>
                </AccordionContent>
              ))}
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollArea>
    </div>
  );

  return (
    <div className="flex max-w-7xl flex-col lg:flex-row h-[400px] md:h-screen mx-auto px-4 lg:px-10 py-6 gap-3">
      {/* === Mobile Sidebar (Sheet) === */}
      <ScrollArea className="lg:hidden mb-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="flex items-center gap-2 text-primary border px-4 py-2 rounded-md">
            <MenuIcon />
            <span>Course Menu</span>
          </SheetTrigger>
          <SheetContent side="left" className="w-[90vw] max-w-sm">
            <SheetHeader>
              <SheetTitle>{courseData.title}</SheetTitle>
            </SheetHeader>
            {SidebarContent}
          </SheetContent>
        </Sheet>
      </ScrollArea>

      {/* === Desktop Sidebar === */}
      <aside className="hidden lg:block basis-1.5/5">{SidebarContent}</aside>

      {/* === Video Player === */}
      <div className="flex-1 border md:sticky md:top-25 rounded-lg h-[400px]">
        <iframe
          className="w-full h-full rounded-lg"
          src="https://www.youtube.com/embed/TlB_eWDSMt4"
          title="Course Video"
          frameBorder="0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
