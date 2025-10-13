import type { Department } from "@/lib/types";

export function StatsBar({ total, byDepartment }: { total: number; byDepartment: Record<Department, number> }) {
  const stats = [
    {
      label: "Total Students",
      value: total,
      color: "text-gray-900",
      bgColor: "bg-gradient-to-br from-gray-50 to-gray-100",
      icon: "👥"
    },
    {
      label: "M.Sc Computer Science",
      value: byDepartment["M.Sc CS"] ?? 0,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
      icon: "💻"
    },
    {
      label: "MCA",
      value: byDepartment.MCA ?? 0,
      color: "text-green-600",
      bgColor: "bg-gradient-to-br from-green-50 to-green-100",
      icon: "🎓"
    },
    {
      label: "M.Sc Data Science",
      value: byDepartment["M.Sc DS"] ?? 0,
      color: "text-orange-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
      icon: "📊"
    }
  ];

  return (
    <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, index) => (
        <div key={index} className={`rounded-xl ${stat.bgColor} border border-white/50 p-3 sm:p-4 lg:p-5 shadow-sm hover:shadow-md transition-shadow duration-200`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[10px] sm:text-xs font-medium text-gray-600 uppercase tracking-wide leading-tight">
              {index === 1 ? (
                <>
                  <span className="hidden sm:inline">{stat.label}</span>
                  <span className="sm:hidden">CS</span>
                </>
              ) : index === 3 ? (
                <>
                  <span className="hidden sm:inline">{stat.label}</span>
                  <span className="sm:hidden">DS</span>
                </>
              ) : (
                stat.label
              )}
            </div>
            <span className="text-sm sm:text-lg">{stat.icon}</span>
          </div>
          <div className={`text-xl sm:text-2xl lg:text-3xl font-bold ${stat.color}`}>
            {stat.value.toLocaleString()}
          </div>
          {index > 0 && total > 0 && (
            <div className="mt-1 sm:mt-2 text-[10px] sm:text-xs text-gray-500">
              {((stat.value / total) * 100).toFixed(1)}% of total
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
