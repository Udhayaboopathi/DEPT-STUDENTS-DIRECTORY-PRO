"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Student } from "@/lib/types";
import StudentCard from "./StudentCard";

export function DomainSection({ domain, students }: { domain: string; students: Student[] }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/70 overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50"
      >
        <div className="text-sm font-semibold text-gray-900">{domain}</div>
        <div className="text-xs text-gray-500">{students.length} student{students.length === 1 ? "" : "s"}</div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="px-4 pb-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {students.map((s) => (
                <StudentCard key={`${domain}-${s.name}-${s.mail}`} s={s} />)
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DomainSection;
