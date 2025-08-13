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
import { SkillItem } from "./items/SkillItem";
import { Plus } from "lucide-react";

interface Skill {
  id: string;
  name: string;
  proficiency: number;
}

interface SectionSkillsProps {
  content: Skill[];
  onUpdate: (content: Skill[]) => void;
  isEditing: boolean;
}

export function SectionSkills({ content, onUpdate, isEditing }: SectionSkillsProps) {
  const [skills, setSkills] = useState<Skill[]>(content);
  const [newSkillName, setNewSkillName] = useState("");
  
  // Update local state when the prop changes
  useEffect(() => {
    setSkills(content);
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
      setSkills((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        
        const newItems = arrayMove(items, oldIndex, newIndex);
        onUpdate(newItems);
        return newItems;
      });
    }
  };

  const updateSkill = (id: string, updatedSkill: Partial<Skill>) => {
    const newSkills = skills.map(skill => 
      skill.id === id ? { ...skill, ...updatedSkill } : skill
    );
    
    setSkills(newSkills);
    onUpdate(newSkills);
  };

  const addSkill = () => {
    if (!newSkillName.trim()) return;
    
    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      name: newSkillName,
      proficiency: 3,
    };
    
    const newSkills = [...skills, newSkill];
    setSkills(newSkills);
    onUpdate(newSkills);
    setNewSkillName("");
  };

  const removeSkill = (id: string) => {
    const newSkills = skills.filter(skill => skill.id !== id);
    setSkills(newSkills);
    onUpdate(newSkills);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  if (isEditing) {
    return (
      <div>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToVerticalAxis]}
        >
          <SortableContext
            items={skills.map(skill => skill.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <SkillItem
                  key={skill.id}
                  skill={skill}
                  isEditing={isEditing}
                  onUpdate={(updates) => updateSkill(skill.id, updates)}
                  onRemove={() => removeSkill(skill.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        <div className="mt-4 flex">
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Add a new skill..."
          />
          <button
            onClick={addSkill}
            className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
      {skills.map((skill) => (
        <div key={skill.id} className="flex items-center">
          <div className="mr-2 w-full max-w-[180px]">
            <div className="text-sm">{skill.name}</div>
            <div className="h-1.5 bg-gray-200 rounded-full mt-1">
              <div 
                className="h-1.5 bg-blue-600 rounded-full" 
                style={{ width: `${skill.proficiency * 20}%` }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
} 