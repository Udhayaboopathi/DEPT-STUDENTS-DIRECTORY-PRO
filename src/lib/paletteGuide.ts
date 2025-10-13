// Color Palette Implementation Guide
// This file provides utility functions and guidelines for implementing the three color palettes

import { getPalette } from "./colorPalettes";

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
