"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from "lucide-react";

interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}

interface SectionContactProps {
  content: ContactInfo;
  onUpdate: (content: ContactInfo) => void;
  isEditing: boolean;
}

export function SectionContact({ content, onUpdate, isEditing }: SectionContactProps) {
  const [contactInfo, setContactInfo] = useState<ContactInfo>(content);
  
  // Update local state when the prop changes
  useEffect(() => {
    setContactInfo(content);
  }, [content]);

  const handleInputChange = (field: keyof ContactInfo, value: string) => {
    const updatedInfo = { ...contactInfo, [field]: value };
    setContactInfo(updatedInfo);
    onUpdate(updatedInfo);
  };

  if (isEditing) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="email"
              value={contactInfo.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="you@example.com"
            />
          </div>
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="tel"
              value={contactInfo.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={contactInfo.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="City, Country"
            />
          </div>
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            LinkedIn
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Linkedin className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="url"
              value={contactInfo.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="linkedin.com/in/yourprofile"
            />
          </div>
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            GitHub
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Github className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="url"
              value={contactInfo.github}
              onChange={(e) => handleInputChange('github', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="github.com/yourusername"
            />
          </div>
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Website
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Globe className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="url"
              value={contactInfo.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              className="w-full pl-10 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="yourwebsite.com"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-gray-50 rounded-lg p-4 border border-gray-100">
      {contactInfo.email && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <Mail className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <a href={`mailto:${contactInfo.email}`} className="hover:text-blue-600 transition-colors truncate">
            {contactInfo.email}
          </a>
        </div>
      )}
      
      {contactInfo.phone && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <Phone className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <a href={`tel:${contactInfo.phone}`} className="hover:text-blue-600 transition-colors">
            {contactInfo.phone}
          </a>
        </div>
      )}
      
      {contactInfo.location && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <MapPin className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <span className="truncate">{contactInfo.location}</span>
        </div>
      )}
      
      {contactInfo.linkedin && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <Linkedin className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            LinkedIn
          </a>
        </div>
      )}
      
      {contactInfo.github && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <Github className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            GitHub
          </a>
        </div>
      )}
      
      {contactInfo.website && (
        <div className="flex items-center text-sm text-gray-700 group">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3 group-hover:bg-blue-50 transition-colors">
            <Globe className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
          </div>
          <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors truncate">
            {new URL(contactInfo.website).hostname}
          </a>
        </div>
      )}
    </div>
  );
} 