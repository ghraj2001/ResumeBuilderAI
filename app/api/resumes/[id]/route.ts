import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { 
  getResumeById,
  updateResume,
  deleteResume,
  updateResumeSection
} from '@/lib/services/resumeService';

// GET /api/resumes/[id] - Get a specific resume
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const resolvedParams = await params;
    const resumeId = resolvedParams.id;
    const resume = await getResumeById(resumeId);

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Check if this resume belongs to the authenticated user
    if (resume.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Error fetching resume:', error);
    return NextResponse.json(
      { error: 'Failed to fetch resume' },
      { status: 500 }
    );
  }
}

// PUT /api/resumes/[id] - Update a resume
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const resolvedParams = await params;
    const resumeId = resolvedParams.id;
    const resume = await getResumeById(resumeId);

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Check if this resume belongs to the authenticated user
    if (resume.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    const updates = await request.json();
    const updatedResume = await updateResume(resumeId, updates);

    if (!updatedResume) {
      return NextResponse.json(
        { error: 'Failed to update resume' },
        { status: 500 }
      );
    }

    return NextResponse.json(updatedResume);
  } catch (error) {
    console.error('Error updating resume:', error);
    return NextResponse.json(
      { error: 'Failed to update resume' },
      { status: 500 }
    );
  }
}

// PATCH /api/resumes/[id]/sections/[sectionId] - Update a specific section
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const resumeId = params.id;
    const resume = await getResumeById(resumeId);

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Check if this resume belongs to the authenticated user
    if (resume.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    const { sectionId, ...sectionData } = await request.json();
    if (!sectionId) {
      return NextResponse.json(
        { error: 'Section ID is required' },
        { status: 400 }
      );
    }

    const updatedResume = await updateResumeSection(resumeId, sectionId, sectionData);
    if (!updatedResume) {
      return NextResponse.json(
        { error: 'Failed to update resume section' },
        { status: 500 }
      );
    }

    return NextResponse.json(updatedResume);
  } catch (error) {
    console.error('Error updating resume section:', error);
    return NextResponse.json(
      { error: 'Failed to update resume section' },
      { status: 500 }
    );
  }
}

// DELETE /api/resumes/[id] - Delete a resume
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    const resumeId = params.id;
    const resume = await getResumeById(resumeId);

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Check if this resume belongs to the authenticated user
    if (resume.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }

    const success = await deleteResume(resumeId);
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to delete resume' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting resume:', error);
    return NextResponse.json(
      { error: 'Failed to delete resume' },
      { status: 500 }
    );
  }
} 