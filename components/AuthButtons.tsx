"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { User } from "next-auth";
import { ChevronDown, LogOut, User as UserIcon, FileText, Settings, Plus } from "lucide-react";

interface AuthButtonsProps {
  user: User | null | undefined;
}

export default function AuthButtons({ user }: AuthButtonsProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSignOut = async () => {
    await signOut({ redirect: true, callbackUrl: "/" });
  };

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Link 
          href="/login" 
          className="text-foreground hover:text-[var(--tic-blue-600)] text-sm font-medium transition-colors"
        >
          Sign In
        </Link>
        <Link 
          href="/register" 
          className="bg-[var(--tic-blue-600)] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[var(--tic-blue-500)] transition-colors shadow-sm hover:shadow-md hover:scale-105 transform duration-200"
        >
          Get Started
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2 py-1.5 px-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
        aria-label="User menu"
      >
        {user.image ? (
          <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/70 dark:ring-gray-800/70 group-hover:ring-[var(--tic-blue-500)]/50 transition-all shadow-sm">
            <img 
              src={user.image} 
              alt={user.name || "User"} 
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--tic-blue-400)] to-[var(--tic-blue-600)] flex items-center justify-center text-white ring-2 ring-white/70 dark:ring-gray-800/70 group-hover:ring-[var(--tic-blue-300)]/50 transition-all shadow-sm">
            <span className="text-xs font-bold">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </span>
          </div>
        )}
        
        <div className="flex flex-col items-start">
          <span className="text-sm font-medium leading-tight truncate max-w-[120px]">
            {user.name || "User"}
          </span>
          {user.email && (
            <span className="text-xs text-gray-500 dark:text-gray-400 leading-tight truncate max-w-[120px]">
              {user.email}
            </span>
          )}
        </div>
        
        <ChevronDown 
          className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      
      {/* Dropdown menu */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 z-50 animate-fadeIn overflow-hidden">
          <div className="py-2">
            <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
              <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase">Account</p>
            </div>
            
            <Link 
              href="/dashboard" 
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setDropdownOpen(false)}
            >
              <FileText className="h-4 w-4 text-gray-500" />
              My Resumes
            </Link>
            
            <Link 
              href="/editor/new" 
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setDropdownOpen(false)}
            >
              <Plus className="h-4 w-4 text-gray-500" />
              Create Resume
            </Link>
            
            <Link 
              href="/account" 
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setDropdownOpen(false)}
            >
              <UserIcon className="h-4 w-4 text-gray-500" />
              Profile
            </Link>
            
            <Link 
              href="/settings" 
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setDropdownOpen(false)}
            >
              <Settings className="h-4 w-4 text-gray-500" />
              Settings
            </Link>
            
            <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
            
            <button 
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 w-full text-left transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 