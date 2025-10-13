"use client";
import { useState } from "react";
import type { Student } from "@/lib/types";
import DomainModal from "./DomainModal";

export function DomainSection({ domain, students }: { domain: string; students: Student[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full rounded-xl sm:rounded-2xl border border-gray-200 bg-white/70 hover:bg-white hover:shadow-md transition-all duration-200 p-4 sm:p-6 text-left group"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="text-sm sm:text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
              {domain}
            </div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1">
              <span className="hidden sm:inline">Click to view all students</span>
              <span className="sm:hidden">Tap to view</span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="text-right">
              <div className="text-lg sm:text-2xl font-bold text-gray-900">
                {students.length}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500">
                student{students.length === 1 ? "" : "s"}
              </div>
            </div>
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors flex-shrink-0">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </button>

      <DomainModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        domain={domain}
        students={students}
      />
    </>
  );
}

export default DomainSection;
