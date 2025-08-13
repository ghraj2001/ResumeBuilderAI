"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FilePlus, FileText, Trash2, MoreHorizontal } from "lucide-react";
import { IResume } from "@/lib/models/Resume";

// Extend IResume to include _id as string
interface ResumeWithId extends IResume {
  _id: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [resumes, setResumes] = useState<ResumeWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [resumeName, setResumeName] = useState("Untitled Resume");

  // Fetch user's resumes when component mounts
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/resumes");
        
        if (!response.ok) {
          throw new Error("Failed to fetch resumes");
        }
        
        const data = await response.json();
        setResumes(data);
      } catch (error) {
        console.error("Error fetching resumes:", error);
        setError("Failed to load your resumes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (status === "authenticated") {
      fetchResumes();
    } else if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Create a new resume
  const createNewResume = async () => {
    try {
      setCreating(true);
      const response = await fetch("/api/resumes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: resumeName }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to create a new resume");
      }
      
      const newResume = await response.json();
      router.push(`/editor/${newResume._id}`);
    } catch (error) {
      console.error("Error creating resume:", error);
      setError("Failed to create a new resume. Please try again.");
      setCreating(false);
    }
  };

  // Delete a resume
  const deleteResume = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resume?")) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${id}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        throw new Error("Failed to delete the resume");
      }
      
      // Remove the deleted resume from the state
      setResumes(resumes.filter(resume => resume._id.toString() !== id));
    } catch (error) {
      console.error("Error deleting resume:", error);
      setError("Failed to delete the resume. Please try again.");
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">My Resumes</h1>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <input
              type="text"
              value={resumeName}
              onChange={(e) => setResumeName(e.target.value)}
              placeholder="Resume Name"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <button
            onClick={createNewResume}
            disabled={creating}
            className={`flex items-center px-4 py-2 rounded-md text-white ${
              creating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            <FilePlus className="mr-2 h-5 w-5" />
            {creating ? "Creating..." : "Create New Resume"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumes.length === 0 ? (
          <div className="col-span-3 text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-3" />
            <h3 className="text-lg font-medium text-gray-900">No resumes yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating a new resume.
            </p>
          </div>
        ) : (
          resumes.map((resume) => (
            <div
              key={resume._id.toString()}
              className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <Link href={`/editor/${resume._id}`}>
                <div className="p-5">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2 truncate">
                    {resume.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Last updated: {formatDate(resume.lastUpdated.toString())}
                  </p>
                </div>
              </Link>
              
              <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  Created: {formatDate(resume.createdAt.toString())}
                </span>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => deleteResume(resume._id.toString())}
                    className="p-1 text-gray-500 hover:text-red-500"
                    title="Delete resume"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
} 