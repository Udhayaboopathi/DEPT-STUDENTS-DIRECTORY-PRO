import type { Department, Student, SortOption } from "@/lib/types";

export function filterByDepartment(list: Student[], dep?: Department): Student[] {
  if (!list || !Array.isArray(list)) return [];
  if (!dep) return list;
  return list.filter((s) => s.department === dep);
}

export function filterByQuery(list: Student[], q?: string | null): Student[] {
  if (!list || !Array.isArray(list)) return [];
  const query = (q ?? "").trim().toLowerCase();
  if (!query) return list;
  return list.filter(
    (s) => s.name.toLowerCase().includes(query) || s.interestedDomain.toLowerCase().includes(query)
  );
}

export function sortStudents(list: Student[], by: SortOption): Student[] {
  if (!list || !Array.isArray(list)) return [];
  const arr = [...list];
  switch (by) {
    case "A-Z":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "Department":
      return arr.sort((a, b) => a.department.localeCompare(b.department) || a.name.localeCompare(b.name));
    case "Domain count":
      return arr.sort((a, b) => {
        const cA = (a.interestedDomain.match(/[,/]|\band\b/gi)?.length ?? 0) + 1;
        const cB = (b.interestedDomain.match(/[,/]|\band\b/gi)?.length ?? 0) + 1;
        return cB - cA || a.name.localeCompare(b.name);
      });
    default:
      return arr;
  }
}

export function groupByDomain(list: Student[]): Record<string, Student[]> {
  if (!list || !Array.isArray(list)) return {};
  const map: Record<string, Student[]> = {};
  for (const s of list) {
    const items = s.interestedDomain
      ? s.interestedDomain
          .split(/[,/\n]|\band\b/i)
          .map((d: string) => d.trim())
          .filter(Boolean)
      : ["Unspecified"];
    if (items.length === 0) items.push("Unspecified");
    for (const tag of items) {
      const key = tag;
      if (!map[key]) map[key] = [];
      map[key].push(s);
    }
  }
  return map;
}

export function buildQS(current: Record<string, string | string[] | undefined>, next: Record<string, string>) {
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