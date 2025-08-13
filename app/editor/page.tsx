"use client";

import { useState } from "react";
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy 
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { ResumeSection } from "../../components/editor/ResumeSection";
import { EditorSidebar } from "../../components/editor/EditorSidebar";
import { ArrowLeft, Download, Share2, Save } from "lucide-react";
import Link from "next/link";

type SectionType = {
  id: string;
  type: string;
  title: string;
  content: any;
  isVisible: boolean;
};

export default function ResumeEditorPage() {
  const [resumeName, setResumeName] = useState("Software Engineer Resume");
  const [sections, setSections] = useState<SectionType[]>([
    {
      id: "summary",
      type: "summary",
      title: "Professional Summary",
      content: "Software Engineer with over 5 years of experience in full stack development and backend integrations. Successfully built and automated applications using technologies like MongoDB, NodeJS, NextJs, Angular, .Net Core, Java Spring Boot, and AWS.",
      isVisible: true
    },
    {
      id: "experience",
      type: "experience",
      title: "Work Experience",
      content: [
        {
          id: "exp1",
          company: "Peerislands",
          position: "Software Engineer",
          startDate: "2022-01",
          endDate: "Present",
          isCurrentlyWorking: true,
          location: "Cayman Islands",
          description: "Developing an onboarding suite integrating multiple vendors and creating an AI-driven rule engine platform.",
          visible: true
        },
        {
          id: "exp2",
          company: "Previous Company",
          position: "Junior Developer",
          startDate: "2019-03",
          endDate: "2021-12",
          isCurrentlyWorking: false,
          location: "Remote",
          description: "Worked on various web applications using React and Node.js.",
          visible: true
        }
      ],
      isVisible: true
    },
    {
      id: "education",
      type: "education",
      title: "Education",
      content: [
        {
          id: "edu1",
          institution: "VR Siddhartha Engineering College",
          degree: "B-Tech in Electronics and Communications Engineering",
          startDate: "2016-02",
          endDate: "2020-07",
          location: "Andhra Pradesh",
          gpa: "8.58",
          visible: true
        }
      ],
      isVisible: true
    },
    {
      id: "skills",
      type: "skills",
      title: "Skills",
      content: [
        { id: "skill1", name: "JavaScript", proficiency: 4 },
        { id: "skill2", name: "React", proficiency: 4 },
        { id: "skill3", name: "Node.js", proficiency: 3 },
        { id: "skill4", name: "TypeScript", proficiency: 4 },
        { id: "skill5", name: "MongoDB", proficiency: 3 },
        { id: "skill6", name: "AWS", proficiency: 3 },
      ],
      isVisible: true
    },
    {
      id: "contact",
      type: "contact",
      title: "Contact Information",
      content: {
        email: "akhilkumarpenu@gmail.com",
        phone: "+13459170808",
        location: "Cayman Islands",
        linkedin: "https://www.linkedin.com/in/akhil-kumar-penugonda/",
        github: "https://github.com/akhilpenugonda",
        website: ""
      },
      isVisible: true
    }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const toggleSectionVisibility = (id: string) => {
    setSections(sections.map(section => 
      section.id === id 
        ? { ...section, isVisible: !section.isVisible } 
        : section
    ));
  };

  const updateSectionContent = (id: string, newContent: any) => {
    setSections(sections.map(section => 
      section.id === id 
        ? { ...section, content: newContent } 
        : section
    ));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <input
                type="text"
                value={resumeName}
                onChange={(e) => setResumeName(e.target.value)}
                className="font-medium text-lg border-none focus:ring-0 focus:outline-none px-0 py-0 bg-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-1 text-sm px-3 py-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">
              <Save className="h-4 w-4" />
              <span>Save</span>
            </button>
            
            <button className="flex items-center space-x-1 text-sm px-3 py-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
            
            <button className="flex items-center space-x-1 text-sm px-3 py-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 flex">
        {/* Main resume editing area */}
        <div className="w-3/4 pr-6">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 min-h-[1056px] w-full mx-auto" style={{ maxWidth: "800px" }}>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToVerticalAxis]}
            >
              <SortableContext
                items={sections.filter(s => s.isVisible).map(section => section.id)}
                strategy={verticalListSortingStrategy}
              >
                {sections
                  .filter(section => section.isVisible)
                  .map((section) => (
                    <ResumeSection
                      key={section.id}
                      id={section.id}
                      type={section.type}
                      title={section.title}
                      content={section.content}
                      onUpdate={(content) => updateSectionContent(section.id, content)}
                    />
                  ))}
              </SortableContext>
            </DndContext>

            {sections.filter(s => s.isVisible).length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <p>Add sections from the sidebar to build your resume</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <EditorSidebar 
          sections={sections} 
          onToggleVisibility={toggleSectionVisibility} 
        />
      </div>
    </div>
  );
} 