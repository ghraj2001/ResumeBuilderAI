import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProfile extends Document {
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'student' | 'employee' | 'campus-ambassador' | 'college-coordinator' | 'regional-manager' | 'admin';
  is_active: boolean;
  hashedPassword?: string;
  created_at: Date;
  updated_at: Date;
}

// Only create the model on the server side, not in the browser
const isServer = typeof window === 'undefined';

let ProfileModel: Model<IProfile> | null = null;

if (isServer) {
  const ProfileSchema = new Schema<IProfile>({
    email: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true,
      lowercase: true
    },
    full_name: { 
      type: String, 
      trim: true 
    },
    avatar_url: { 
      type: String 
    },
    role: { 
      type: String, 
      enum: ['student', 'employee', 'campus-ambassador', 'college-coordinator', 'regional-manager', 'admin'],
      default: 'student'
    },
    is_active: { 
      type: Boolean, 
      default: true 
    },
    hashedPassword: { 
      type: String 
    },
    created_at: { 
      type: Date, 
      default: Date.now 
    },
    updated_at: { 
      type: Date, 
      default: Date.now 
    }
  }, {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  });

  // Check if model already exists to avoid model overwrite errors in development
  ProfileModel = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
}

// Export a safe version that won't crash in the browser
export const Profile = ProfileModel; 