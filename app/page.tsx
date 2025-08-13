"use client";

import { useState } from "react";
import { ChevronRight, Edit, Download, Share2, Upload, FileText, Plus, Medal, Star, Award, Zap, FileCheck, Clock, Users, CheckCircle2 } from "lucide-react";
import { GradientButton } from "../components/ui/gradient-button";
import { Card, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import Link from "next/link";

export default function Home() {
  const [resumes] = useState([
    { id: 1, name: "Software Engineer Resume", lastEdited: "2023-06-15" },
    { id: 2, name: "Product Manager Resume", lastEdited: "2023-08-22" },
  ]);

  return (
    <div className="container mx-auto max-w-screen-xl py-8 px-4 md:px-6">
      {/* Hero Section with Awards (Jobright-inspired) */}
      <section className="py-12 md:py-16 lg:py-20 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[var(--tic-blue-500)]/5 rounded-3xl -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        </div>
        
        {/* Award badges (Jobright-inspired) */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="relative py-2 px-4 rounded-full border border-[var(--tic-blue-500)]/30 bg-white/30 backdrop-blur-sm text-sm font-medium flex items-center gap-2">
            <Award className="h-4 w-4 text-[var(--tic-blue-600)]" />
            <span>Featured in ProductHunt</span>
            <Star className="h-4 w-4 text-amber-500 ml-1" />
          </div>
          <div className="relative py-2 px-4 rounded-full border border-[var(--tic-blue-500)]/30 bg-white/30 backdrop-blur-sm text-sm font-medium flex items-center gap-2">
            <Medal className="h-4 w-4 text-[var(--tic-blue-600)]" />
            <span>Top Rated Resume Builder</span>
            <Star className="h-4 w-4 text-amber-500 ml-1" />
          </div>
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mx-auto">
            Create Your Professional Resume <span className="tic-gradient-text">in Minutes</span>
          </h1>
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
            Let AI help you build a standout resume that lands more interviews
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link href="/create">
              <GradientButton size="lg" rightIcon={<ChevronRight size={18} />} className="px-8 py-6 text-base">
                Create Free Resume
              </GradientButton>
            </Link>
            <Link href="/templates">
              <GradientButton variant="outline" size="lg" className="px-8 py-6 text-base">
                View Templates
              </GradientButton>
            </Link>
          </div>
        </div>
        
        {/* Statistics (Jobright-inspired) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-4">
            <div className="text-4xl font-bold tic-gradient-text">15K+</div>
            <p className="text-muted-foreground mt-2">Resumes Created</p>
          </div>
          <div className="text-center p-4">
            <div className="text-4xl font-bold tic-gradient-text">98%</div>
            <p className="text-muted-foreground mt-2">Interview Rate</p>
          </div>
          <div className="text-center p-4">
            <div className="text-4xl font-bold tic-gradient-text">200+</div>
            <p className="text-muted-foreground mt-2">Templates</p>
          </div>
          <div className="text-center p-4">
            <div className="text-4xl font-bold tic-gradient-text">24/7</div>
            <p className="text-muted-foreground mt-2">AI Support</p>
          </div>
        </div>
      </section>

      {/* How It Works Section (Jobright-inspired) */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-16">
          <span className="tic-gradient-text">How it works</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          <div className="text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full tic-gradient-bg flex items-center justify-center mb-6">
              <FileCheck className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Choose a Template</h3>
            <p className="text-muted-foreground">Select from our professionally-designed resume templates</p>
          </div>
          
          <div className="text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full tic-gradient-bg flex items-center justify-center mb-6">
              <Edit className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Add Your Details</h3>
            <p className="text-muted-foreground">Fill in your information or let our AI help you optimize content</p>
          </div>
          
          <div className="text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full tic-gradient-bg flex items-center justify-center mb-6">
              <Download className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Download & Share</h3>
            <p className="text-muted-foreground">Export in multiple formats or share your resume with a custom link</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-[var(--tic-blue-500)]/5 rounded-3xl">
        <h2 className="text-3xl font-bold text-center mb-16">
          <span className="tic-gradient-text">Powerful features</span> to build your resume
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          <Card variant="highlight" className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/20">
                <Zap className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>AI Content Generation</CardTitle>
              <CardDescription>
                Let our AI help you write compelling bullet points that highlight your achievements
              </CardDescription>
              <div className="h-1 w-12 mt-auto tic-gradient-bg"></div>
            </div>
          </Card>
          
          <Card className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/10">
                <FileCheck className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>ATS-Friendly Templates</CardTitle>
              <CardDescription>
                Our resume templates are designed to pass through Applicant Tracking Systems
              </CardDescription>
              <div className="h-1 w-12 mt-auto bg-[var(--tic-blue-500)]/30"></div>
            </div>
          </Card>
          
          <Card className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/10">
                <Clock className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>Quick & Easy Editing</CardTitle>
              <CardDescription>
                Create and update your resume in minutes with our intuitive editor
              </CardDescription>
              <div className="h-1 w-12 mt-auto bg-[var(--tic-blue-500)]/30"></div>
            </div>
          </Card>
          
          <Card className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/10">
                <Download className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>Multiple Export Formats</CardTitle>
              <CardDescription>
                Download your resume as PDF, Word, TXT, or HTML for different application needs
              </CardDescription>
              <div className="h-1 w-12 mt-auto bg-[var(--tic-blue-500)]/30"></div>
            </div>
          </Card>
          
          <Card className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/10">
                <Users className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>Recruiter Insights</CardTitle>
              <CardDescription>
                Get feedback on your resume from real recruiters in your industry
              </CardDescription>
              <div className="h-1 w-12 mt-auto bg-[var(--tic-blue-500)]/30"></div>
            </div>
          </Card>
          
          <Card className="p-6 border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--tic-blue-500)]/10">
                <Share2 className="h-6 w-6 tic-text" />
              </div>
              <CardTitle>One-Click Sharing</CardTitle>
              <CardDescription>
                Share your resume with employers via a custom shareable link
              </CardDescription>
              <div className="h-1 w-12 mt-auto bg-[var(--tic-blue-500)]/30"></div>
            </div>
          </Card>
        </div>
        
        <div className="text-center mt-12">
          <Link href="/features">
            <GradientButton size="lg">
              Explore All Features
            </GradientButton>
          </Link>
        </div>
      </section>

      {/* Testimonials Section (Jobright-inspired) */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-6">
          <span className="tic-gradient-text">What our users say</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Thousands of job seekers have used our resume builder to land their dream jobs
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-6">
            <div className="flex flex-col gap-4">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-amber-500" fill="#F59E0B" />
                ))}
              </div>
              <p className="text-muted-foreground italic">&ldquo;I landed 3 interviews within a week of using this resume builder. The AI suggestions were incredibly helpful!&rdquo;</p>
              <div className="flex items-center mt-4">
                <div className="w-10 h-10 rounded-full bg-[var(--tic-blue-500)]/20 flex items-center justify-center mr-3">
                  <span className="font-medium text-sm">JD</span>
                </div>
                <div>
                  <h4 className="font-medium">John Doe</h4>
                  <p className="text-xs text-muted-foreground">Software Engineer</p>
                </div>
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex flex-col gap-4">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-amber-500" fill="#F59E0B" />
                ))}
              </div>
              <p className="text-muted-foreground italic">&ldquo;The templates are beautiful and the ATS optimization feature really gave me confidence in my applications.&rdquo;</p>
              <div className="flex items-center mt-4">
                <div className="w-10 h-10 rounded-full bg-[var(--tic-blue-500)]/20 flex items-center justify-center mr-3">
                  <span className="font-medium text-sm">SJ</span>
                </div>
                <div>
                  <h4 className="font-medium">Sarah Johnson</h4>
                  <p className="text-xs text-muted-foreground">Marketing Manager</p>
                </div>
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex flex-col gap-4">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-amber-500" fill="#F59E0B" />
                ))}
              </div>
              <p className="text-muted-foreground italic">&ldquo;I was stuck with my resume for weeks. This tool helped me complete it in 20 minutes with better content than I could write myself.&rdquo;</p>
              <div className="flex items-center mt-4">
                <div className="w-10 h-10 rounded-full bg-[var(--tic-blue-500)]/20 flex items-center justify-center mr-3">
                  <span className="font-medium text-sm">RL</span>
                </div>
                <div>
                  <h4 className="font-medium">Robert Lee</h4>
                  <p className="text-xs text-muted-foreground">Product Designer</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Your Resumes Section */}
      <section className="py-12 border-t">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Your Resumes</h2>
          <Link href="/create">
            <GradientButton leftIcon={<Plus size={16} />}>New Resume</GradientButton>
          </Link>
        </div>
        
        <div className="grid gap-6">
          {resumes.map((resume) => (
            <div 
              key={resume.id}
              className="group p-4 border rounded-lg flex items-center justify-between transition-all hover:tic-border hover:bg-[var(--tic-blue-500)]/5 pulse-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full tic-gradient-bg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium">{resume.name}</h3>
                  <p className="text-sm text-muted-foreground">Last edited: {resume.lastEdited}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/edit/${resume.id}`}>
                  <button className="p-2 rounded-md hover:bg-[var(--tic-blue-500)]/10 tic-text">
                    <Edit className="h-4 w-4" />
                  </button>
                </Link>
                <Link href={`/download/${resume.id}`}>
                  <button className="p-2 rounded-md hover:bg-[var(--tic-blue-500)]/10 tic-text">
                    <Download className="h-4 w-4" />
                  </button>
                </Link>
                <Link href={`/share/${resume.id}`}>
                  <button className="p-2 rounded-md hover:bg-[var(--tic-blue-500)]/10 tic-text">
                    <Share2 className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          ))}
          
          {/* Empty state */}
          {resumes.length === 0 && (
            <Card variant="outline" className="p-8 text-center">
              <CardContent className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[var(--tic-blue-500)]/10 flex items-center justify-center">
                  <Upload className="h-8 w-8 tic-text" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">No resumes yet</h3>
                  <p className="text-muted-foreground">Create your first resume to get started</p>
                </div>
                <Link href="/create">
                  <GradientButton className="mt-4" leftIcon={<Plus size={16} />}>
                    Create Resume
                  </GradientButton>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
      
      {/* Call to Action (Jobright-inspired) */}
      <section className="py-16 text-center">
        <div className="bg-[var(--tic-blue-500)]/5 rounded-3xl p-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to create a resume that gets you hired?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers who have successfully landed interviews with resumes built using our platform
          </p>
          <Link href="/signup">
            <GradientButton size="lg" className="px-8 py-6 text-lg">
              Get Started for Free
            </GradientButton>
          </Link>
          <div className="flex items-center justify-center mt-6 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            <span>No credit card required</span>
          </div>
        </div>
      </section>
    </div>
  );
}
