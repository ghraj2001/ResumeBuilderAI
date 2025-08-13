import { connectToDatabase } from '@/lib/mongodb/client';
import { Resume, IResume, IResumeSection } from '@/lib/models/Resume';
import { ObjectId } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

// Connect to database before operations
const ensureDbConnection = async () => {
  try {
    await connectToDatabase();
    return true;
  } catch (error) {
    console.error('Failed to connect to database:', error);
    return false;
  }
};

// Get a resume by ID
export async function getResumeById(resumeId: string): Promise<IResume | null> {
  const connected = await ensureDbConnection();
  if (!connected) return null;

  try {
    const resume = await Resume.findById(resumeId);
    return resume;
  } catch (error) {
    console.error('Error fetching resume:', error);
    return null;
  }
}

// Get all resumes for a user
export async function getResumesByUserId(userId: string): Promise<IResume[]> {
  const connected = await ensureDbConnection();
  if (!connected) return [];

  try {
    const resumes = await Resume.find({ userId: new ObjectId(userId) })
      .sort({ lastUpdated: -1 });
    return resumes;
  } catch (error) {
    console.error('Error fetching user resumes:', error);
    return [];
  }
}

// Create a new resume
export async function createResume(userId: string, name: string): Promise<IResume | null> {
  const connected = await ensureDbConnection();
  if (!connected) return null;

  try {
    // Create default sections for a new resume
    const defaultSections: IResumeSection[] = [
      {
        id: uuidv4(),
        type: "summary",
        title: "Professional Summary",
        content: {
          content: "A brief overview of your professional background and career goals."
        },
        isVisible: true
      },
      {
        id: uuidv4(),
        type: "experience",
        title: "Work Experience",
        content: [],
        isVisible: true
      },
      {
        id: uuidv4(),
        type: "education",
        title: "Education",
        content: [],
        isVisible: true
      },
      {
        id: uuidv4(),
        type: "skills",
        title: "Skills",
        content: [],
        isVisible: true
      },
      {
        id: uuidv4(),
        type: "contact",
        title: "Contact Information",
        content: {
          email: "",
          phone: "",
          location: "",
          linkedin: "",
          github: "",
          website: ""
        },
        isVisible: true
      }
    ];

    const newResume = new Resume({
      name,
      userId: new ObjectId(userId),
      sections: defaultSections,
      lastUpdated: new Date(),
      createdAt: new Date()
    });

    await newResume.save();
    return newResume;
  } catch (error) {
    console.error('Error creating resume:', error);
    return null;
  }
}

// Update a resume
export async function updateResume(
  resumeId: string, 
  updates: Partial<IResume>
): Promise<IResume | null> {
  const connected = await ensureDbConnection();
  if (!connected) return null;

  try {
    // Update the lastUpdated timestamp
    updates.lastUpdated = new Date();
    
    const resume = await Resume.findByIdAndUpdate(
      resumeId, 
      { $set: updates },
      { new: true } // Return the updated document
    );
    
    return resume;
  } catch (error) {
    console.error('Error updating resume:', error);
    return null;
  }
}

// Update a specific section in a resume
export async function updateResumeSection(
  resumeId: string,
  sectionId: string,
  sectionData: Partial<IResumeSection>
): Promise<IResume | null> {
  const connected = await ensureDbConnection();
  if (!connected) return null;

  try {
    const resume = await Resume.findById(resumeId);
    if (!resume) return null;

    // Find the section index
    const sectionIndex = resume.sections.findIndex(s => s.id === sectionId);
    if (sectionIndex === -1) return null;

    // Update the section
    Object.assign(resume.sections[sectionIndex], sectionData);
    
    // Update the lastUpdated timestamp
    resume.lastUpdated = new Date();
    
    await resume.save();
    return resume;
  } catch (error) {
    console.error('Error updating resume section:', error);
    return null;
  }
}

// Delete a resume
export async function deleteResume(resumeId: string): Promise<boolean> {
  const connected = await ensureDbConnection();
  if (!connected) return false;

  try {
    await Resume.findByIdAndDelete(resumeId);
    return true;
  } catch (error) {
    console.error('Error deleting resume:', error);
    return false;
  }
} 