"use client";
// No animation needed
import type { Student } from "@/lib/types";

export function StudentCard({ s }: { s: Student }) {
  // Simple color palette for clean design
  const color = s.department === "M.Sc CS" ? "blue" : s.department === "MCA" ? "green" : "orange";
  const focusRing = color === "blue"
    ? "focus:ring-blue-200"
    : color === "green"
    ? "focus:ring-green-200"
    : "focus:ring-orange-200";
  const tagBg = color === "blue" ? "bg-blue-100" : color === "green" ? "bg-green-100" : "bg-orange-100";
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
    <div
      onClick={onOpenPortfolio}
      onKeyDown={onKeyOpen}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : -1}
      aria-label={clickable ? `Open portfolio of ${s.name}` : undefined}
      className={`block rounded-lg sm:rounded-xl border border-gray-200 bg-white shadow-sm p-3 sm:p-4 focus:outline-none focus:ring-2 ${focusRing} ${clickable ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-sm sm:text-base font-semibold text-gray-900 truncate">{s.name}</div>
          <div className={`text-xs mt-0.5 inline-flex items-center gap-1 ${deptText}`}> 
            <span className={`inline-flex size-2 rounded-full ${dotBg}`} />
            <span className="truncate">
              {s.department === "M.Sc CS" ? (
                <>
                  <span className="hidden sm:inline">M.Sc Computer Science</span>
                  <span className="sm:hidden">M.Sc CS</span>
                </>
              ) : s.department === "M.Sc DS" ? (
                <>
                  <span className="hidden sm:inline">M.Sc Data Science</span>
                  <span className="sm:hidden">M.Sc DS</span>
                </>
              ) : (
                s.department
              )}
            </span>
          </div>
        </div>
        <a
          href={`mailto:${encodeURIComponent(s.mail)}?subject=${encodeURIComponent("Student Profile - " + s.name)}`}
          className={`text-xs px-2 py-1 rounded-md border ${tagBorder} ${tagText} ${emailHoverBg} whitespace-nowrap flex-shrink-0`}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="hidden sm:inline">Email</span>
          <span className="sm:hidden">✉️</span>
        </a>
      </div>
      
      <div className="mt-2 text-xs sm:text-sm text-gray-600 break-words">
        <span className="text-gray-500">Email: </span>
        <span className="break-all">{s.mail || s.emailAddress}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1 sm:gap-1.5">
        {domains.slice(0, 3).map((d, i) => (
          <span key={i} className={`text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ${tagBg} ${tagText} border ${tagBorder} truncate max-w-[80px] sm:max-w-none`}>
            {d}
          </span>
        ))}
        {domains.length > 3 && (
          <span className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
            +{domains.length - 3}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 sm:gap-3 text-xs">
        {s.portfolio && (
          <a className="text-blue-600 hover:underline truncate flex-1" href={s.portfolio} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            <span className="hidden sm:inline">Portfolio ↗</span>
            <span className="sm:hidden">🌐</span>
          </a>
        )}
        {s.resume && (
          <a className="text-blue-600 hover:underline truncate flex-1" href={s.resume} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            <span className="hidden sm:inline">Resume ↗</span>
            <span className="sm:hidden">📄</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default StudentCard;
