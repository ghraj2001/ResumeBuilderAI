"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, Palette } from "lucide-react";
import { cn, toggleDarkMode, setTheme } from "../../lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Initialize dark mode state from localStorage or system preference
    const storedTheme = localStorage.getItem("color-theme");
    
    if (storedTheme === "dark" || 
        (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }

    // Initialize theme color
    const themeColor = localStorage.getItem("theme-color") as "blue" | "green" | "purple" | "orange" | null;
    if (themeColor && themeColor !== "blue") {
      document.documentElement.classList.add(themeColor);
    }
  }, []);

  // Toggle between light and dark mode
  const handleToggleDarkMode = () => {
    toggleDarkMode(!isDark);
    setIsDark(!isDark);
  };

  // Set theme color
  const handleSetTheme = (theme: "blue" | "green" | "purple" | "orange") => {
    setTheme(theme);
    setIsOpen(false);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main toggle button */}
      <button
        onClick={handleToggleDarkMode}
        className={cn(
          "rounded-full p-2 transition-colors",
          "hover:tic-gradient-bg hover:text-white",
          "bg-secondary/70 text-foreground"
        )}
        aria-label="Toggle dark mode"
      >
        {isDark ? (
          <Moon className="h-5 w-5" />
        ) : (
          <Sun className="h-5 w-5" />
        )}
      </button>

      {/* Theme selector */}
      <div className="relative ml-2 inline-block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "rounded-full p-2 transition-colors",
            "hover:tic-gradient-bg hover:text-white",
            "bg-secondary/70 text-foreground"
          )}
          aria-label="Select theme"
        >
          <Palette className="h-5 w-5" />
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-40 rounded-lg border bg-card p-2 shadow-lg z-10">
            <div className="space-y-1">
              <button
                onClick={() => handleSetTheme("blue")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-secondary"
              >
                <div className="h-4 w-4 rounded-full bg-blue-500"></div>
                <span>Blue (Default)</span>
              </button>
              
              <button
                onClick={() => handleSetTheme("green")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-secondary"
              >
                <div className="h-4 w-4 rounded-full bg-green-500"></div>
                <span>Green</span>
              </button>
              
              <button
                onClick={() => handleSetTheme("purple")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-secondary"
              >
                <div className="h-4 w-4 rounded-full bg-purple-500"></div>
                <span>Purple</span>
              </button>
              
              <button
                onClick={() => handleSetTheme("orange")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-secondary"
              >
                <div className="h-4 w-4 rounded-full bg-orange-500"></div>
                <span>Orange</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 