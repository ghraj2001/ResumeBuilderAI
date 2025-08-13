"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string[];
}

interface ExperienceItemProps {
  experience: Experience;
  isEditing: boolean;
  onUpdate: (updated: Experience) => void;
  onRemove: () => void;
}

export function ExperienceItem({ experience, isEditing, onUpdate, onRemove }: ExperienceItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({ id: experience.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const handleInputChange = (field: keyof Experience, value: string | string[]) => {
    onUpdate({ ...experience, [field]: value });
  };

  const handleDescriptionChange = (index: number, value: string) => {
    const newDescription = [...experience.description];
    newDescription[index] = value;
    handleInputChange('description', newDescription);
  };

  const addBulletPoint = () => {
    const newDescription = [...experience.description, ""];
    handleInputChange('description', newDescription);
  };

  const removeBulletPoint = (index: number) => {
    const newDescription = [...experience.description];
    newDescription.splice(index, 1);
    handleInputChange('description', newDescription);
  };

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="p-4 mb-3 border rounded-md bg-white shadow-sm hover:shadow-md transition-shadow"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex justify-between mb-3">
          <div className="grid grid-cols-2 gap-4 w-full">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company
              </label>
              <input
                type="text"
                value={experience.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Company Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position
              </label>
              <input
                type="text"
                value={experience.position}
                onChange={(e) => handleInputChange('position', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Job Title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={experience.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="month"
                value={experience.endDate}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Present (leave empty if current)"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                value={experience.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="City, Country"
              />
            </div>
          </div>
          <div className="flex items-start ml-2">
            <button
              {...attributes}
              {...listeners}
              type="button"
              className="p-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
              title="Drag to reorder"
            >
              <GripVertical size={20} />
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="p-1 text-gray-400 hover:text-red-600"
              title="Remove experience"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Responsibilities & Achievements
          </label>
          {experience.description.map((bullet, index) => (
            <div key={index} className="flex items-center mb-2">
              <span className="mr-2 text-gray-500">•</span>
              <textarea
                value={bullet}
                onChange={(e) => handleDescriptionChange(index, e.target.value)}
                className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe your achievements and responsibilities"
                rows={2}
              />
              <button
                type="button"
                onClick={() => removeBulletPoint(index)}
                className="ml-2 p-1 text-gray-400 hover:text-red-600"
                title="Remove bullet point"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addBulletPoint}
            className="mt-2 px-3 py-1 text-sm text-blue-600 hover:text-blue-800 rounded-md border border-blue-300 hover:border-blue-500"
          >
            + Add Bullet Point
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-4">
      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{experience.company}</h3>
          <p className="text-gray-700">{experience.position}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-600">
            {formatDate(experience.startDate)} - {experience.endDate ? formatDate(experience.endDate) : "Present"}
          </p>
          <p className="text-gray-600 text-sm">{experience.location}</p>
        </div>
      </div>
      <ul className="mt-2 pl-6 list-disc">
        {experience.description.map((bullet, index) => (
          <li key={index} className="text-gray-700 mb-1">
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
} 