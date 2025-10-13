// src/lib/colorPalettes.ts

export interface ColorPalette {
  theme_name: string;
  description: string;
  colors: {
    [key: string]: string | string[];
  };
  tailwind_classes: {
    [key: string]: string;
  };
  vibe: string;
}

export const colorPalettes: ColorPalette[] = [
  {
    "theme_name": "Tech Neo Glow",
    "description": "A futuristic, modern, and professional palette with subtle neon accents — perfect for Computer Science or IT-themed sites.",
    "colors": {
      "background": "#F8FAFC",
      "card_background": "#FFFFFF",
      "text_primary": "#0F172A",
      "primary_accent": "#2563EB",
      "secondary_accent": "#10B981",
      "tertiary_accent": "#F97316",
      "tag_backgrounds": ["#E0E7FF", "#D1FAE5", "#FFEDD5"],
      "hover_glow": "#60A5FA"
    },
    "tailwind_classes": {
      "background": "bg-slate-50",
      "card_background": "bg-white",
      "text_primary": "text-slate-900",
      "primary_accent": "text-blue-600",
      "secondary_accent": "text-emerald-500",
      "tertiary_accent": "text-orange-500",
      "hover_glow": "hover:shadow-blue-300/40"
    },
    "vibe": "Clean, tech-forward, minimal neon aesthetic"
  },
  {
    "theme_name": "Aurora Spectrum",
    "description": "A vibrant gradient-based theme inspired by aurora lights — ideal for creative, colorful, and visually dynamic presentations.",
    "colors": {
      "background_gradient": ["#EEF2FF", "#F0FDFA", "#FFF7ED"],
      "card_background": "#FFFFFF",
      "text_primary": "#111827",
      "primary_accent": "#6366F1",
      "secondary_accent": "#0EA5E9",
      "highlight_gradient": ["#6366F1", "#0EA5E9", "#F59E0B"],
      "button_hover_glow": "#A5B4FC"
    },
    "tailwind_classes": {
      "background_gradient": "bg-gradient-to-br from-indigo-50 via-teal-50 to-orange-50",
      "card_background": "bg-white",
      "text_primary": "text-gray-900",
      "primary_accent": "text-indigo-500",
      "secondary_accent": "text-sky-500",
      "highlight_gradient": "bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-400",
      "hover_glow": "hover:shadow-indigo-200/40"
    },
    "vibe": "Creative, colorful, energetic, perfect for portfolio showcases"
  },
  {
    "theme_name": "Minimal Pro",
    "description": "A clean, elegant, and recruiter-ready professional palette — minimalistic with soft accent tones per department.",
    "colors": {
      "background": "#F9FAFB",
      "card_background": "#FFFFFF",
      "border": "#E5E7EB",
      "text_primary": "#111827",
      "primary_accent": "#3B82F6",
      "secondary_accent": "#22C55E",
      "tertiary_accent": "#F59E0B",
      "tag_backgrounds": ["#EFF6FF", "#ECFDF5", "#FFFBEB"],
      "hover_shadow": "#BFDBFE"
    },
    "tailwind_classes": {
      "background": "bg-gray-50",
      "card_background": "bg-white",
      "border": "border-gray-200",
      "text_primary": "text-gray-900",
      "primary_accent": "text-blue-500",
      "secondary_accent": "text-green-500",
      "tertiary_accent": "text-amber-500",
      "hover_shadow": "hover:shadow-blue-100"
    },
    "vibe": "Elegant, minimal, corporate, recruiter-friendly aesthetic"
  }
];

export const getPalette = (themeName: string): ColorPalette | undefined => {
  return colorPalettes.find(p => p.theme_name === themeName);
};
