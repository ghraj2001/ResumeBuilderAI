import mongoose, { Schema, Document, Model } from 'mongoose';

// Section type interfaces
export interface ISummarySection {
  content: string;
}

export interface IExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrentlyWorking?: boolean;
  location: string;
  description: string | string[];
  visible?: boolean;
}

export interface IEducationItem {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  visible?: boolean;
}

export interface ISkillItem {
  id: string;
  name: string;
  proficiency: number;
}

export interface IContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface IResumeSection {
  id: string;
  type: string;
  title: string;
  content: ISummarySection | IExperienceItem[] | IEducationItem[] | ISkillItem[] | IContactInfo;
  isVisible: boolean;
}

export interface IResume extends Document {
  name: string;
  userId: Schema.Types.ObjectId;
  sections: IResumeSection[];
  lastUpdated: Date;
  createdAt: Date;
}

const ResumeSchema = new Schema<IResume>({
  name: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'Profile', required: true },
  sections: [{
    id: { type: String, required: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    content: { type: Schema.Types.Mixed, required: true },
    isVisible: { type: Boolean, default: true }
  }],
  lastUpdated: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// Create or retrieve the Resume model
export const Resume = (mongoose.models.Resume as Model<IResume>) || 
  mongoose.model<IResume>('Resume', ResumeSchema); 