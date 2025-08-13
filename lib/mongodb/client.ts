import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

// Define MongoDB connection cache type
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<any> | null;
}

// Declare global variable type
declare global {
  var mongoose: MongooseCache | undefined;
}

// Global variable to store the MongoDB connection
let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

// Initialize the cached connection if it doesn't exist
if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Connect to MongoDB using Mongoose
 * Returns the connection object
 */
export async function connectToDatabase() {
  // If we already have a connection, return it
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    // Create a new connection promise
    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log('MongoDB connected successfully');
        return mongoose;
      })
      .catch((error) => {
        console.error('MongoDB connection error:', error);
        throw error;
      });
  }

  // Wait for the connection to be established
  cached.conn = await cached.promise;
  return cached.conn;
}

/**
 * Disconnect from MongoDB
 */
export async function disconnectFromDatabase() {
  await mongoose.disconnect();
  console.log('MongoDB disconnected');
}

/**
 * Check if database is connected
 * Returns true if connected, false otherwise
 */
export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
} 

export const checkDatabaseConnection = async () => {
  try {
    if (!isDatabaseConnected()) {
      await connectToDatabase();
    }
    return mongoose.connection.readyState === 1;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}; 