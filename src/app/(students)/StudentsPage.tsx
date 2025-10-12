import { fetchStudents, groupByDomain, sortStudents, type SortOption } from "@/lib/fetchStudents";
import type { Department, Student } from "@/lib/types";
import DomainSection from "@/components/DomainSection";
import StatsBar from "@/components/StatsBar";

function filterByDepartment(list: Student[], dep?: Department): Student[] {
  if (!dep) return list;
  return list.filter((s) => s.department === dep);
}

function filterByQuery(list: Student[], q?: string | null): Student[] {
  const query = (q ?? "").trim().toLowerCase();
  if (!query) return list;
  return list.filter(
    (s) => s.name.toLowerCase().includes(query) || s.interestedDomain.toLowerCase().includes(query)
  );
}

function buildQS(current: Record<string, string | string[] | undefined>, next: Record<string, string>) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(current)) {
    if (v == null) continue;
    if (Array.isArray(v)) v.forEach((val) => params.append(k, String(val)));
    else params.set(k, String(v));
  }
  for (const [k, v] of Object.entries(next)) {
    if (!v) params.delete(k);
    else params.set(k, v);
  }
  return params.toString();
}

export default async function StudentsPage({
  title,
  department,
  query,
}: {
  title: string;
  department?: Department;
  query: { q?: string; sort?: SortOption };
}) {
  try {
    const { students, counts } = await fetchStudents();
    const filtered = filterByQuery(filterByDepartment(students, department), query.q);
    const sortBy: SortOption = (query.sort as SortOption) ?? "A-Z";
    const sorted = sortStudents(filtered, sortBy);
    const grouped = groupByDomain(sorted);
    const domains = Object.keys(grouped).sort((a, b) => grouped[b].length - grouped[a].length);

    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">{title}</h1>
            <p className="text-xs text-gray-500 mt-1">Live data from Google Sheets CSV</p>
          </div>
          <div className="text-sm">
            <label className="text-gray-600 mr-2">Sort:</label>
            <a href={`?${buildQS(query as any, { sort: "A-Z" })}`} className={`px-2 py-1 rounded border ${sortBy === "A-Z" ? "bg-gray-900 text-white" : ""}`}>A–Z</a>
            <a href={`?${buildQS(query as any, { sort: "Department" })}`} className={`ml-2 px-2 py-1 rounded border ${sortBy === "Department" ? "bg-gray-900 text-white" : ""}`}>Department</a>
            <a href={`?${buildQS(query as any, { sort: "Domain count" })}`} className={`ml-2 px-2 py-1 rounded border ${sortBy === "Domain count" ? "bg-gray-900 text-white" : ""}`}>Domain count</a>
          </div>
        </div>

        <StatsBar total={counts.total} byDepartment={counts.byDepartment} />

        {domains.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-600">
            No students found. Try clearing search or checking the data source.
          </div>
        ) : (
          <div className="space-y-4">
          {domains.map((d) => (
            <DomainSection key={d} domain={d} students={grouped[d]} />
          ))}
          </div>
        )}
      </div>
    );
  } catch (e: any) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Failed to load students</h1>
        <p className="text-sm text-gray-600 mt-2">{e?.message ?? "Unknown error"}</p>
        <a
          className="inline-block mt-4 px-4 py-2 rounded-lg bg-gray-900 text-white"
          href={typeof window === "undefined" ? "/all" : window.location.pathname}
        >
          Retry
        </a>
      </div>
    );
  }
}
