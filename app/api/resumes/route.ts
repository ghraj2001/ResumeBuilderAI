import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { 
  getResumesByUserId, 
  createResume 
} from '@/lib/services/resumeService';

// GET /api/resumes - Get all resumes for the authenticated user
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const resumes = await getResumesByUserId(session.user.id);
    return NextResponse.json(resumes);
  } catch (error) {
    console.error('Error fetching resumes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
      { status: 500 }
    );
  }
}

// POST /api/resumes - Create a new resume
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const { name } = await request.json();
    if (!name) {
      return NextResponse.json(
        { error: 'Resume name is required' },
        { status: 400 }
      );
    }

    const resume = await createResume(session.user.id, name);
    if (!resume) {
      return NextResponse.json(
        { error: 'Failed to create resume' },
        { status: 500 }
      );
    }

    return NextResponse.json(resume, { status: 201 });
  } catch (error) {
    console.error('Error creating resume:', error);
    return NextResponse.json(
      { error: 'Failed to create resume' },
      { status: 500 }
    );
  }
} 