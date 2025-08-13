import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { connectToDatabase } from '@/lib/mongodb/client';
import { Profile } from '@/lib/models/Profile';

export async function POST(req: NextRequest) {
  try {
    // Parse request body
    const { name, email, password } = await req.json();
    
    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }
    
    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }
    
    // Connect to database
    await connectToDatabase();
    
    // Check if user already exists
    const existingUser = await Profile.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = await Profile.create({
      email,
      full_name: name,
      hashedPassword,
      role: 'student',
      is_active: true,
      created_at: new Date(),
      updated_at: new Date()
    });
    
    // Remove password from the response
    const user = {
      id: newUser._id.toString(),
      email: newUser.email,
      name: newUser.full_name,
      role: newUser.role
    };
    
    return NextResponse.json(
      { user, message: 'User registered successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
} 