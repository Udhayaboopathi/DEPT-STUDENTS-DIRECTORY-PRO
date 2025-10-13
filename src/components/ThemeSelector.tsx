"use client";
import { useState, useEffect } from "react";
import { colorPalettes, getPalette } from "@/lib/colorPalettes";

export function ThemeSelector() {
  const [selectedTheme, setSelectedTheme] = useState("Minimal Pro");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load theme from localStorage on component mount
    const savedTheme = localStorage.getItem("selectedTheme");
    if (savedTheme && getPalette(savedTheme)) {
      setSelectedTheme(savedTheme);
    }
  }, []);

  const handleThemeChange = (themeName: string) => {
    setSelectedTheme(themeName);
    localStorage.setItem("selectedTheme", themeName);
    setIsOpen(false);
    
    // Apply theme to document root for global CSS variables
    const palette = getPalette(themeName);
    if (palette) {
      document.documentElement.style.setProperty('--theme-background', palette.colors.background as string);
      document.documentElement.style.setProperty('--theme-text', palette.colors.text_primary as string);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 via-green-500 to-orange-500"></span>
        <span className="hidden sm:inline">Theme</span>
        <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 py-1 mb-2">
              Choose Theme
            </div>
            {colorPalettes.map((palette) => (
              <button
                key={palette.theme_name}
                onClick={() => handleThemeChange(palette.theme_name)}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                  selectedTheme === palette.theme_name
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {palette.theme_name === "Tech Neo Glow" && (
                      <>
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      </>
                    )}
                    {palette.theme_name === "Aurora Spectrum" && (
                      <>
                        <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                        <div className="w-3 h-3 rounded-full bg-sky-500"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      </>
                    )}
                    {palette.theme_name === "Minimal Pro" && (
                      <>
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      </>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{palette.theme_name}</div>
                    <div className="text-xs text-gray-500">{palette.vibe}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default ThemeSelector;