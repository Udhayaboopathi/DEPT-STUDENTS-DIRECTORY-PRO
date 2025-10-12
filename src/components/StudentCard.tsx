"use client";
import { motion } from "framer-motion";
import type { Student } from "@/lib/types";

export function StudentCard({ s }: { s: Student }) {
  const color = s.department === "M.Sc CS" ? "blue" : s.department === "MCA" ? "green" : "orange";
  const focusRing =
    color === "blue"
      ? "focus:ring-blue-300"
      : color === "green"
      ? "focus:ring-green-300"
      : "focus:ring-orange-300";
  const tagBg = color === "blue" ? "bg-blue-50" : color === "green" ? "bg-green-50" : "bg-orange-50";
  const tagText = color === "blue" ? "text-blue-700" : color === "green" ? "text-green-700" : "text-orange-700";
  const tagBorder = color === "blue" ? "border-blue-200" : color === "green" ? "border-green-200" : "border-orange-200";
  const deptText = color === "blue" ? "text-blue-700" : color === "green" ? "text-green-700" : "text-orange-700";
  const dotBg = color === "blue" ? "bg-blue-500" : color === "green" ? "bg-green-500" : "bg-orange-500";
  const emailHoverBg = color === "blue" ? "hover:bg-blue-50" : color === "green" ? "hover:bg-green-50" : "hover:bg-orange-50";

  const domains = s.interestedDomain
    ? s.interestedDomain
        .split(/[,/]|\band\b/i)
        .map((d) => d.trim())
        .filter(Boolean)
    : ["Unspecified"];

  const clickable = Boolean(s.portfolio);
  const onOpenPortfolio = () => {
    if (!s.portfolio) return;
    try {
      window.open(s.portfolio, "_blank", "noopener,noreferrer");
    } catch {}
  };
  const onKeyOpen: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if (!clickable) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpenPortfolio();
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={onOpenPortfolio}
      onKeyDown={onKeyOpen}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : -1}
      aria-label={clickable ? `Open portfolio of ${s.name}` : undefined}
      className={`block rounded-xl bg-white border border-gray-200 shadow-sm p-4 hover:shadow-md focus:outline-none focus:ring-2 ${focusRing} ${clickable ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-gray-900">{s.name}</div>
          <div className={`text-xs mt-0.5 inline-flex items-center gap-1 ${deptText}`}>
            <span className={`inline-flex size-2 rounded-full ${dotBg}`} />
            {s.department}
          </div>
        </div>
        <a
          href={`mailto:${encodeURIComponent(s.mail)}?subject=${encodeURIComponent("Student Profile - " + s.name)}`}
          className={`text-xs px-2 py-1 rounded-md border ${tagBorder} ${tagText} ${emailHoverBg}`}
          onClick={(e) => e.stopPropagation()}
        >
          Send Email
        </a>
      </div>
      <div className="mt-2 text-sm text-gray-600 break-words">
        <span className="text-gray-500">Email: </span>
        {s.mail || s.emailAddress}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {domains.map((d, i) => (
          <span key={i} className={`text-[10px] px-2 py-1 rounded-full ${tagBg} ${tagText} border ${tagBorder}`}>
            {d}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs">
        {s.portfolio && (
          <a className="text-blue-600 hover:underline" href={s.portfolio} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            Portfolio ↗
          </a>
        )}
        {s.resume && (
          <a className="text-blue-600 hover:underline" href={s.resume} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            Resume ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default StudentCard;
