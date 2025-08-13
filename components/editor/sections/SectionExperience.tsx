"use client";

import { useState, useEffect } from "react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { Briefcase, PlusCircle } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { ExperienceItem, Experience } from "./items/ExperienceItem";

interface SectionExperienceProps {
  isEditing: boolean;
  experiences: Experience[];
  onUpdate: (experiences: Experience[]) => void;
}

export default function SectionExperience({ isEditing, experiences, onUpdate }: SectionExperienceProps) {
  const [items, setItems] = useState<Experience[]>(experiences || []);

  useEffect(() => {
    setItems(experiences || []);
  }, [experiences]);

  useEffect(() => {
    if (JSON.stringify(items) !== JSON.stringify(experiences)) {
      onUpdate(items);
    }
  }, [items, onUpdate, experiences]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    
    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over.id);
        
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: uuidv4(),
      company: "Company Name",
      position: "Job Title",
      startDate: "",
      endDate: "",
      location: "",
      description: [""]
    };
    
    setItems(prevItems => [...prevItems, newExperience]);
  };

  const handleUpdateExperience = (updatedExperience: Experience) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === updatedExperience.id ? updatedExperience : item
      )
    );
  };

  const handleRemoveExperience = (experienceId: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== experienceId));
  };

  return (
    <div className="mb-6">
      <div className="flex items-center mb-4">
        <Briefcase className="mr-2 h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Work Experience</h2>
      </div>

      {items.length === 0 && isEditing && (
        <div className="text-center p-4 border border-dashed border-gray-300 rounded-md mb-4">
          <p className="text-gray-500 mb-2">No work experience added yet</p>
          <button 
            onClick={handleAddExperience}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md inline-flex items-center"
          >
            <PlusCircle className="mr-1 h-4 w-4" />
            Add Experience
          </button>
        </div>
      )}
      
      {isEditing ? (
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={items.map(item => item.id)}
            strategy={verticalListSortingStrategy}
          >
            {items.map((experience) => (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                isEditing={isEditing}
                onUpdate={(updated) => handleUpdateExperience(updated)}
                onRemove={() => handleRemoveExperience(experience.id)}
              />
            ))}
          </SortableContext>
        </DndContext>
      ) : (
        <div>
          {items.map((experience) => (
            <ExperienceItem
              key={experience.id}
              experience={experience}
              isEditing={false}
              onUpdate={(updated) => handleUpdateExperience(updated)}
              onRemove={() => {}}
            />
          ))}
        </div>
      )}

      {isEditing && (
        <div className="mt-3">
          <button
            onClick={handleAddExperience}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <PlusCircle className="mr-1 h-4 w-4" />
            Add Another Experience
          </button>
        </div>
      )}
    </div>
  );
} 