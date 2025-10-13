// Color Palette Implementation Guide
// This file provides detailed usage examples for implementing the three color palettes

import React from "react";
import { getPalette } from "./colorPalettes";

/**
 * PALETTE IMPLEMENTATION EXAMPLES
 * 
 * Here are practical examples of how to implement each color palette
 * in your React components.
 */

// Example 1: Tech Neo Glow Implementation
export const TechNeoGlowExample: React.FC = () => {
  const palette = getPalette("Tech Neo Glow");

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Main container with tech glow background */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md hover:shadow-blue-300/40 transition-all duration-200">
        <h2 className="text-slate-900 text-lg font-semibold">Student Name</h2>
        <p className="text-blue-600 text-sm">M.Sc Computer Science</p>

        {/* Tags with tech glow colors */}
        <div className="flex gap-2 mt-3">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
            AI/ML
          </span>
          <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">
            Web Dev
          </span>
        </div>
      </div>
    </div>
  );
};

// Example 2: Aurora Spectrum Implementation
export const AuroraSpectrumExample: React.FC = () => {
  const palette = getPalette("Aurora Spectrum");

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-teal-50 to-orange-50 min-h-screen">
      {/* Gradient background with aurora effects */}
      <div className="bg-white rounded-xl shadow-sm p-4 hover:shadow-indigo-200/40 transition-all duration-200">
        <h2 className="text-gray-900 text-lg font-semibold">Student Name</h2>
        <p className="text-indigo-500 text-sm">M.Sc Computer Science</p>

        {/* Vibrant accent tags */}
        <div className="flex gap-2 mt-3">
          <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs">
            Machine Learning
          </span>
          <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded-full text-xs">
            Data Science
          </span>
        </div>

        {/* Highlight gradient button */}
        <button className="mt-4 bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-400 text-white px-4 py-2 rounded-lg">
          View Portfolio
        </button>
      </div>
    </div>
  );
};

// Example 3: Minimal Pro Implementation
export const MinimalProExample: React.FC = () => {
  const palette = getPalette("Minimal Pro");

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Clean, corporate background */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-all duration-200">
        <h2 className="text-gray-900 text-lg font-semibold">Student Name</h2>
        <p className="text-blue-500 text-sm">M.Sc Computer Science</p>

        {/* Subtle professional tags */}
        <div className="flex gap-2 mt-3">
          <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-full text-xs">
            Software Engineering
          </span>
          <span className="bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full text-xs">
            Backend Development
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * DEPARTMENT-SPECIFIC COLOR MAPPING
 * 
 * Use these functions to get consistent colors for each department
 * across all three palettes.
 */

type PaletteStyle = {
  text: string;
  bg: string;
  border: string;
};

export const getDepartmentColors = (
  department: string,
  paletteName: string
): PaletteStyle | null => {
  const palette = getPalette(paletteName);
  if (!palette) return null;

  const departmentMap = {
    "M.Sc CS": {
      "Tech Neo Glow": {
        text: "text-blue-600",
        bg: "bg-blue-100",
        border: "border-blue-200",
      },
      "Aurora Spectrum": {
        text: "text-indigo-500",
        bg: "bg-indigo-100",
        border: "border-indigo-200",
      },
      "Minimal Pro": {
        text: "text-blue-500",
        bg: "bg-blue-50",
        border: "border-blue-200",
      },
    },
    MCA: {
      "Tech Neo Glow": {
        text: "text-emerald-500",
        bg: "bg-emerald-100",
        border: "border-emerald-200",
      },
      "Aurora Spectrum": {
        text: "text-sky-500",
        bg: "bg-sky-100",
        border: "border-sky-200",
      },
      "Minimal Pro": {
        text: "text-green-500",
        bg: "bg-green-50",
        border: "border-green-200",
      },
    },
    "M.Sc DS": {
      "Tech Neo Glow": {
        text: "text-orange-500",
        bg: "bg-orange-100",
        border: "border-orange-200",
      },
      "Aurora Spectrum": {
        text: "text-amber-500",
        bg: "bg-amber-100",
        border: "border-amber-200",
      },
      "Minimal Pro": {
        text: "text-amber-500",
        bg: "bg-amber-50",
        border: "border-amber-200",
      },
    },
  };

  return (
    departmentMap[
      department as keyof typeof departmentMap
    ]?.[paletteName as keyof (typeof departmentMap)["M.Sc CS"]] ?? null
  );
};

/**
 * USAGE GUIDELINES BY COMPONENT TYPE
 * 
 * Apply these patterns consistently across your application.
 */

export const usageGuidelines = {
  "Tech Neo Glow": {
    body: "bg-slate-50",
    cards:
      "bg-white border border-gray-200 shadow-sm hover:shadow-md hover:shadow-blue-300/40",
    text: "text-slate-900",
    buttons: "bg-blue-600 text-white hover:bg-blue-700",
    links: "text-blue-600 hover:underline",
  },
  "Aurora Spectrum": {
    body: "bg-gradient-to-br from-indigo-50 via-teal-50 to-orange-50",
    cards: "bg-white shadow-sm hover:shadow-indigo-200/40",
    text: "text-gray-900",
    buttons:
      "bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-400 text-white",
    links: "text-indigo-500 hover:underline",
  },
  "Minimal Pro": {
    body: "bg-gray-50",
    cards: "bg-white border border-gray-200 shadow-sm hover:shadow-md",
    text: "text-gray-900",
    buttons: "bg-blue-500 text-white hover:bg-blue-600 border border-blue-500",
    links: "text-blue-500 hover:underline",
  },
};
