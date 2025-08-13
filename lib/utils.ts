import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class names and merges Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Get initials from a name (first letter of each word)
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map(part => part.charAt(0).toUpperCase())
    .join("")
    .substring(0, 2);
}

/**
 * Check if dark mode is enabled
 */
export function isDarkMode(): boolean {
  if (typeof window === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

/**
 * Toggle between light and dark mode
 */
export function toggleDarkMode(isDark?: boolean): void {
  if (typeof window === "undefined") return;
  
  const htmlElement = document.documentElement;
  const setDark = isDark !== undefined ? isDark : !htmlElement.classList.contains("dark");
  
  if (setDark) {
    htmlElement.classList.add("dark");
    localStorage.setItem("color-theme", "dark");
  } else {
    htmlElement.classList.remove("dark");
    localStorage.setItem("color-theme", "light");
  }
}

/**
 * Set a specific theme (color variant)
 */
export function setTheme(theme: "blue" | "green" | "purple" | "orange"): void {
  if (typeof window === "undefined") return;
  
  const htmlElement = document.documentElement;
  
  // Remove any existing theme classes
  htmlElement.classList.remove("blue", "green", "purple", "orange");
  
  // Add the new theme class if it's not the default blue
  if (theme !== "blue") {
    htmlElement.classList.add(theme);
  }
  
  // Store in local storage
  localStorage.setItem("theme-color", theme);
} 