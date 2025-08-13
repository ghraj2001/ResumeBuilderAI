"use client";

import { useState, useEffect } from "react";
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
import { EducationItem } from "./items/EducationItem";
import { Plus } from "lucide-react";

interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  visible: boolean;
}

interface SectionEducationProps {
  content: Education[];
  onUpdate: (content: Education[]) => void;
  isEditing: boolean;
}

export function SectionEducation({ content, onUpdate, isEditing }: SectionEducationProps) {
  const [educations, setEducations] = useState<Education[]>(content);
  
  // Update local state when the prop changes
  useEffect(() => {
    setEducations(content);
  }, [content]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setEducations((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        
        const newItems = arrayMove(items, oldIndex, newIndex);
        onUpdate(newItems);
        return newItems;
      });
    }
  };

  const updateEducation = (id: string, updatedEducation: Partial<Education>) => {
    const newEducations = educations.map(edu => 
      edu.id === id ? { ...edu, ...updatedEducation } : edu
    );
    
    setEducations(newEducations);
    onUpdate(newEducations);
  };

  const addEducation = () => {
    const newEducation: Education = {
      id: `edu-${Date.now()}`,
      institution: "New Institution",
      degree: "Degree / Field of Study",
      startDate: new Date().toISOString().substring(0, 7), // YYYY-MM format
      endDate: "",
      location: "",
      gpa: "",
      visible: true
    };
    
    const newEducations = [...educations, newEducation];
    setEducations(newEducations);
    onUpdate(newEducations);
  };

  const removeEducation = (id: string) => {
    const newEducations = educations.filter(edu => edu.id !== id);
    setEducations(newEducations);
    onUpdate(newEducations);
  };

  return (
    <div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext
          items={educations.map(edu => edu.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {educations.map((education) => (
              <EducationItem
                key={education.id}
                education={education}
                isEditing={isEditing}
                onUpdate={(updates) => updateEducation(education.id, updates)}
                onRemove={() => removeEducation(education.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {isEditing && (
        <button
          onClick={addEducation}
          className="mt-4 flex items-center justify-center w-full py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Education
        </button>
      )}
    </div>
  );
} 