import type { NextAuthConfig } from 'next-auth';
import type { Session, User } from 'next-auth';
import type { DefaultJWT } from 'next-auth/jwt';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
// Import these conditionally inside functions
import type { IProfile } from '@/lib/models/Profile';
import { ObjectId } from 'mongodb';
import type { Model } from 'mongoose';

// Check if we're running on the server or client
const isServer = typeof window === 'undefined';

// Only import Profile model when needed
let Profile: Model<IProfile> | null = null;
let connectToDatabase: (() => Promise<unknown>) | null = null;
let checkDatabaseConnection: (() => Promise<boolean>) | null = null;

// We'll dynamically import these in server contexts
if (isServer) {
  // Dynamic imports to avoid client-side errors
  import('@/lib/models/Profile').then(module => {
    Profile = module.Profile;
  });
  import('@/lib/mongodb/client').then(module => {
    connectToDatabase = module.connectToDatabase;
    checkDatabaseConnection = module.checkDatabaseConnection;
  });
}

export type UserRole = 'student' | 'employee' | 'campus-ambassador' | 'college-coordinator' | 'regional-manager' | 'admin';

interface CustomUser extends User {
  role: UserRole;
  is_active: boolean;
  full_name?: string;
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
  hashedPassword?: string;
}

interface CustomSession extends Session {
  user: CustomUser;
}

declare module 'next-auth' {
  interface User {
    role: UserRole;
    is_active: boolean;
    full_name?: string;
    avatar_url?: string;
    created_at: Date;
    updated_at: Date;
    hashedPassword?: string;
  }
  interface JWT extends DefaultJWT {
    role: UserRole;
    is_active: boolean;
    full_name?: string;
    avatar_url?: string;
    created_at: Date;
    updated_at: Date;
  }
}

// Helper function to safely connect to the database with retries
const safeDbConnect = async (retries = 3) => {
  if (!isServer) return false;
  
  let attempts = 0;
  while (attempts < retries) {
    try {
      await connectToDatabase!();
      const isConnected = await checkDatabaseConnection!();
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

// Edge-compatible minimal providers without bcrypt
const edgeProviders = [
  GithubProvider({
    clientId: process.env.GITHUB_ID ?? '',
    clientSecret: process.env.GITHUB_SECRET ?? '',
    authorization: {
      params: {
        prompt: "select_account"
      }
    }
  }),
  GoogleProvider({
    clientId: process.env.GOOGLE_ID ?? '',
    clientSecret: process.env.GOOGLE_SECRET ?? '',
    authorization: {
      params: {
        prompt: "select_account"
      }
    }
  })
];

const authConfig = {
  session: { strategy: "jwt" },
  providers: edgeProviders, // Use edge-compatible providers by default
  pages: {
    signIn: '/login',
    signOut: '/',
    error: '/login', // Error code passed in query string as ?error=
    verifyRequest: '/login' // (used for check email message)
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Always redirect to dashboard after successful sign-in
      if (url.startsWith(baseUrl)) {
        return `${baseUrl}/dashboard`;
      } else if (url.startsWith('/')) {
        return `${baseUrl}${url}`;
      }
      return url;
    },
    async signIn({ user, account }) {
      if (account?.provider === "google" || account?.provider === "github") {
        if (!isServer) return true;
        
        try {
          const connected = await safeDbConnect();
          if (!connected) {
            console.error('Failed to connect to database during sign-in');
            throw new Error('Database connection failed');
          }
          
          const { email, name, image } = user;
          let existingUser = await Profile!.findOne({ email });

          if (!existingUser) {
            existingUser = await Profile!.create({
              email,
              full_name: name,
              avatar_url: image,
              role: 'student' as UserRole,
              is_active: true,
              created_at: new Date(),
              updated_at: new Date()
            });
          }
          return true;
        } catch (error) {
          console.error('Error during sign in:', error);
          throw new Error("Error while creating user");
        }
      }
      return account?.provider === "credentials";
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role as UserRole;
        session.user.id = token.id as string;
        session.user.is_active = token.is_active as boolean;
      }
      
      if (isServer) {
        try {
          const connected = await safeDbConnect();
          if (!connected) {
            console.warn('Database connection failed during session lookup, using token data only');
            return session as CustomSession;
          }
          
          const dbUser = await Profile!.findOne({ email: session.user.email }).lean() as unknown as (IProfile & { _id: ObjectId });
          if (dbUser) {
            session.user.role = dbUser.role;
            session.user.id = dbUser._id.toString();
            session.user.is_active = dbUser.is_active;
            session.user.full_name = dbUser.full_name;
            session.user.avatar_url = dbUser.avatar_url;
            session.user.email = dbUser.email;
            session.user.created_at = dbUser.created_at;
            session.user.updated_at = dbUser.updated_at;
          }
        } catch (error) {
          console.error('Error during session callback:', error);
          // Return session with at least the token data
        }
      }
      
      return session as CustomSession;
    },
    async jwt({ token, user }) {
      if (user) {
        if (!isServer) {
          // Set basic properties from the user object we already have
          token.role = user.role;
          token.is_active = user.is_active;
          token.created_at = user.created_at;
          token.updated_at = user.updated_at;
          return token;
        }
        
        try {
          const connected = await safeDbConnect();
          if (!connected) {
            console.warn('Database connection failed during JWT creation, using basic user data');
            // Set basic properties from the user object we already have
            token.role = user.role;
            token.is_active = user.is_active;
            token.created_at = user.created_at;
            token.updated_at = user.updated_at;
            return token;
          }
          
          const dbUser = await Profile!.findOne({ email: user.email }).lean() as unknown as (IProfile & { _id: ObjectId });
          if (dbUser) {
            token = { ...token, ...dbUser };
          }
        } catch (error) {
          console.error('Error during JWT callback:', error);
          // Return token with at least the basic user data
        }
      }
      return token;
    }
  }
} satisfies NextAuthConfig;

export default authConfig;
