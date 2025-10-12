import type { Department } from "@/lib/types";

export function StatsBar({ total, byDepartment }: { total: number; byDepartment: Record<Department, number> }) {
  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3">
      <div className="rounded-xl bg-white shadow border p-4">
        <div className="text-xs text-gray-500">Total Students</div>
        <div className="text-2xl font-semibold">{total}</div>
      </div>
      <div className="rounded-xl bg-white shadow border p-4">
        <div className="text-xs text-gray-500">M.Sc CS</div>
        <div className="text-2xl font-semibold text-blue-600">{byDepartment["M.Sc CS"] ?? 0}</div>
      </div>
      <div className="rounded-xl bg-white shadow border p-4">
        <div className="text-xs text-gray-500">MCA</div>
        <div className="text-2xl font-semibold text-green-600">{byDepartment.MCA ?? 0}</div>
      </div>
      <div className="rounded-xl bg-white shadow border p-4">
        <div className="text-xs text-gray-500">M.Sc DS</div>
        <div className="text-2xl font-semibold text-orange-600">{byDepartment["M.Sc DS"] ?? 0}</div>
      </div>
    </div>
  );
}

export default StatsBar;
