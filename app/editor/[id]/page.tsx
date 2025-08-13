"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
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
import { ResumeSection } from "@/components/editor/ResumeSection";
import { EditorSidebar } from "@/components/editor/EditorSidebar";
import { ArrowLeft, Download, Share2, Save } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { IResumeSection } from "@/lib/models/Resume";
import { ISummarySection, IExperienceItem, IEducationItem, ISkillItem, IContactInfo } from "@/lib/models/Resume";
import { v4 as uuidv4 } from 'uuid';

// Default sections for new resumes
const defaultSections: IResumeSection[] = [
  {
    id: uuidv4(),
    type: "contact",
    title: "Contact Information",
    isVisible: true,
    content: {
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      website: ""
    }
  },
  {
    id: uuidv4(),
    type: "summary",
    title: "Professional Summary",
    isVisible: true,
    content: { content: "" } as ISummarySection
  },
  {
    id: uuidv4(),
    type: "experience",
    title: "Work Experience",
    isVisible: true,
    content: []
  },
  {
    id: uuidv4(),
    type: "education",
    title: "Education",
    isVisible: true,
    content: []
  },
  {
    id: uuidv4(),
    type: "skills",
    title: "Skills",
    isVisible: true,
    content: []
  }
];

export default function ResumeEditorPage() {
  const { id } = useParams();
  const resumeId = Array.isArray(id) ? id[0] : id || "";
  const { data: session } = useSession();
  const isNewResume = resumeId === "new";

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [resumeName, setResumeName] = useState("Untitled Resume");
  const [sections, setSections] = useState<IResumeSection[]>([]);
  const [actualResumeId, setActualResumeId] = useState<string | null>(isNewResume ? null : resumeId);

  // Handle new resume creation
  useEffect(() => {
    if (!session) return;
    
    if (isNewResume && !actualResumeId) {
      const createNewResume = async () => {
        try {
          setLoading(true);
          
          const response = await fetch('/api/resumes', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: resumeName,
              sections: defaultSections,
            }),
          });
          
          if (!response.ok) {
            throw new Error("Failed to create resume");
          }
          
          const data = await response.json();
          setActualResumeId(data.id);
          setSections(defaultSections);
          
          // Update URL without refreshing the page
          window.history.replaceState({}, '', `/editor/${data.id}`);
          
          setLoading(false);
        } catch (error) {
          console.error("Error creating resume:", error);
          setError("Failed to create resume. Please try again.");
          setLoading(false);
        }
      };
      
      createNewResume();
    }
  }, [session, isNewResume, actualResumeId, resumeName]);

  // Fetch existing resume data
  useEffect(() => {
    if (!session || isNewResume || !actualResumeId) return;

    const fetchResume = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/resumes/${actualResumeId}`);
        
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || "Failed to fetch resume");
        }
        
        const resumeData = await response.json();
        setResumeName(resumeData.name || "Untitled Resume");
        setSections(resumeData.sections || []);
      } catch (error) {
        console.error("Error fetching resume:", error);
        setError("Failed to load resume. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [actualResumeId, session, isNewResume]);

  // Configure DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end event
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

  // Toggle section visibility
  const toggleSectionVisibility = (id: string) => {
    setSections(sections.map(section => 
      section.id === id 
        ? { ...section, isVisible: !section.isVisible } 
        : section
    ));
  };

  // Update section content
  const updateSectionContent = (id: string, newContent: ISummarySection | IExperienceItem[] | IEducationItem[] | ISkillItem[] | IContactInfo) => {
    setSections(sections.map(section => 
      section.id === id 
        ? { ...section, content: newContent } 
        : section
    ));
  };

  // Save resume changes
  const saveResume = async () => {
    if (!actualResumeId) return;
    
    try {
      setSaving(true);
      
      const response = await fetch(`/api/resumes/${actualResumeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: resumeName,
          sections: sections,
        }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save resume");
      }
      
      // Optionally show a success message
    } catch (error) {
      console.error("Error saving resume:", error);
      setError("Failed to save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="text-red-500 mb-4">{error}</div>
        <Link href="/dashboard" className="text-blue-500 hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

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
                placeholder="Untitled Resume"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              className={`flex items-center space-x-1 text-sm px-3 py-1.5 rounded-md text-white ${
                saving ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
              }`}
              onClick={saveResume}
              disabled={saving || !actualResumeId}
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Saving...' : 'Save'}</span>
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

      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row">
        {/* Main resume editing area */}
        <div className="w-full md:w-3/4 md:pr-6">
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
        <div className="w-full md:w-1/4 mt-6 md:mt-0">
          <EditorSidebar 
            sections={sections} 
            onToggleVisibility={toggleSectionVisibility} 
          />
        </div>
      </div>
    </div>
  );
} 