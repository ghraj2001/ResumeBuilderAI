# TIC Resume Builder

A modern resume builder application built with Next.js that helps users create professional resumes in minutes with the help of AI content generation.

## Features

- **AI-Powered Content Generation**: Get help writing compelling bullet points and resume content
- **ATS-Friendly Templates**: Choose from professionally designed templates that pass Applicant Tracking Systems
- **Quick & Easy Editing**: Intuitive interface for fast resume creation and updates
- **Multiple Export Formats**: Download your resume as PDF, Word, TXT, or HTML
- **One-Click Sharing**: Share your resume with employers via custom links
- **MongoDB Integration**: Securely store user data and resume information
- **Authentication**: Secure user authentication with NextAuth

## Tech Stack

- **Frontend**: Next.js 15, React 19, TailwindCSS
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose
- **Styling**: TailwindCSS, Radix UI components
- **Drag and Drop**: DND Kit
- **UI Components**: Customized Radix UI components

## Getting Started

### Prerequisites

- Node.js 18 or later
- MongoDB database (local or Atlas)
- Google OAuth credentials (for authentication)

### Environment Setup

1. Clone the repository
2. Copy the env.local.example file to .env.local:
   ```bash
   cp env.local.example .env.local
   ```
3. Fill in the environment variables in .env.local:
   - `GOOGLE_ID` and `GOOGLE_SECRET`: Get from Google Cloud Console
   - `MONGODB_URI`: Your MongoDB connection string
   - `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL`: Set to your application URL (http://localhost:3000 for development)
   - `NEXTAUTH_SECRET`: Generate a random secret for session encryption

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## Project Structure

- `/app`: Next.js app router based components and pages
- `/components`: Reusable UI components
- `/lib`: Utility functions and shared code
- `/public`: Static assets like images
- `/types`: TypeScript type definitions

## License

This project is privately owned by The Interns Company.
