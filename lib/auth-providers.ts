import CredentialProvider from 'next-auth/providers/credentials';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from "bcrypt"; // Server-side only import
import { Profile } from '@/lib/models/Profile';
import { connectToDatabase, checkDatabaseConnection } from '@/lib/mongodb/client';
import type { IProfile } from '@/lib/models/Profile';

// Helper function to safely connect to the database with retries
const safeDbConnect = async (retries = 3) => {
  let attempts = 0;
  while (attempts < retries) {
    try {
      await connectToDatabase();
      const isConnected = await checkDatabaseConnection();
      if (isConnected) return true;
      // If we get here, connection check returned false
      console.log(`Connection check failed, retrying (${attempts + 1}/${retries})...`);
    } catch (error) {
      console.error(`Database connection attempt ${attempts + 1} failed:`, error);
    }
    attempts++;
    // Wait before retrying (exponential backoff)
    await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempts)));
  }
  return false;
};

// This is only used in server components/API routes
export const getAuthProviders = () => [
  GithubProvider({
    clientId: process.env.GITHUB_ID ?? '',
    clientSecret: process.env.GITHUB_SECRET ?? ''
  }),
  GoogleProvider({
    clientId: process.env.GOOGLE_ID ?? '',
    clientSecret: process.env.GOOGLE_SECRET ?? ''
  }),
  CredentialProvider({
    credentials: {
      email: { type: 'email' },
      password: { type: 'password' }
    },
    async authorize(credentials) {
      try {
        const connected = await safeDbConnect();
        if (!connected) {
          console.error('Failed to connect to database after retries');
          throw new Error('Database connection failed');
        }
        
        const user = await Profile.findOne({ email: credentials?.email }).lean() as IProfile | null;
        
        if (!user || !user.hashedPassword || !(await bcrypt.compare(credentials?.password as string, user.hashedPassword))) {
          return null;
        }
        return user;
      } catch (error) {
        console.error('Authentication error:', error);
        return null;
      }
    }
  })
]; 