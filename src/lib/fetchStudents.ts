import Papa from "papaparse";
import type { Department, Student, StudentRaw, StudentsResponse } from "@/lib/types";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const CSV_URL =
  process.env.GOOGLE_SHEETS_CSV_URL ||
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vS4bb92OQDW4YZkSik7ljCkdmzERn0t6qfnyDV0LiH5tc809BtrarkR4rLTYX99Mx0zx-b_PxRwYWNl/pub?output=csv";

// Simple in-memory cache for server runtime
let cache: { data: StudentsResponse; ts: number } | null = null;
const CACHE_TTL_MS = 1000 * 60; // 1 minute

function normStr(v?: string): string {
  return (v ?? "").toString().trim();
}

function isDepartment(dep: string): dep is Department {
  return dep === "M.Sc CS" || dep === "MCA" || dep === "M.Sc DS";
}

function normalizeDepartment(input: string): Department | null {
  const s = input.toLowerCase().replace(/[^a-z]/g, " ").replace(/\s+/g, " ").trim();
  if (!s) return null;
  // direct contains checks for common variants
  if (s.includes("mca")) return "MCA";
  if (s.includes("data") && s.includes("science")) return "M.Sc DS";
  if ((s.includes("msc") || s.includes("m sc") || s.includes("master")) && (s.includes("cs") || s.includes("computer") && s.includes("science"))) {
    return "M.Sc CS";
  }
  if (s.includes("cs")) return "M.Sc CS";
  if (s.includes("ds")) return "M.Sc DS";
  return null;
}

function getAny(row: StudentRaw, keys: string[]): string {
  for (const k of keys) {
    const v = row[k];
    if (v != null && String(v).trim() !== "") return String(v);
  }
  return "";
}

function normalizeStudent(row: StudentRaw): Student | null {
  const name = normStr(getAny(row, ["Name", "Full Name", "Student Name"]));
  const departmentRaw = normStr(getAny(row, ["Department", "Programme", "Program", "Course"]));
  const department = isDepartment(departmentRaw)
    ? departmentRaw
    : normalizeDepartment(departmentRaw) ?? ("" as Department);
  const interestedDomain = normStr(getAny(row, ["Interested Domain", "Interested Domains", "Domain", "Domains", "Area of Interest"]));
  const mailRaw = normStr(getAny(row, ["Mail", "Email", "Email address", "Email Address"]));
  const mail = mailRaw && !/^none|null|na|n\/a|-$/i.test(mailRaw) ? mailRaw : normStr(getAny(row, ["Email address", "Email Address", "Email"])) ;
  if (!name || !department || !mail) return null;

  const portfolioRaw = normStr(getAny(row, ["Portfolio", "Portfolio Link", "Website"])) ;
  const portfolio = portfolioRaw && !/^none|null|na|n\/a|-$/i.test(portfolioRaw) ? portfolioRaw : undefined;
  const resumeRaw = normStr(getAny(row, ["Upload Your Resume", "Resume", "Resume Link"])) ;
  const resume = resumeRaw && !/^none|null|na|n\/a|-$/i.test(resumeRaw) ? resumeRaw : undefined;

  const student: Student = {
    timestamp: normStr(getAny(row, ["Timestamp", "Submitted At"])) ,
    emailAddress: normStr(getAny(row, ["Email address", "Email Address", "Email"])) ,
    name,
    department,
    interestedDomain,
    mail,
    portfolio,
    resume,
  };
  return student;
}

export async function fetchStudents(force = false): Promise<StudentsResponse> {
  if (!force && cache && Date.now() - cache.ts < CACHE_TTL_MS) return cache.data;

  let csvText: string;
  try {
    csvText = await fetchCsvWithRetry(CSV_URL, 2, 7000);
  } catch (err: any) {
    try {
      // Try local sample fallback
      const samplePath = join(process.cwd(), "public", "data", "sample.csv");
      csvText = await readFile(samplePath, "utf8");
      console.warn("Using local sample.csv due to fetch error:", err?.message || err);
    } catch (e2) {
      if (cache) {
        console.warn("Using stale cached students due to fetch error:", err?.message || err);
        return cache.data;
      }
      throw new Error(`Failed to fetch CSV and no fallback available: ${err?.message || err}`);
    }
  }

  const parsed = Papa.parse<StudentRaw>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h: string) => h.trim(),
  });
  if (parsed.errors?.length) {
    console.warn("CSV parse errors", parsed.errors.slice(0, 3));
  }
  const students = (parsed.data || [])
    .map(normalizeStudent)
    .filter((s): s is Student => !!s);

  const countsByDepartment = students.reduce(
    (acc, s) => {
      acc[s.department] = (acc[s.department] ?? 0) + 1;
      return acc;
    },
    { "M.Sc CS": 0, MCA: 0, "M.Sc DS": 0 } as Record<Department, number>
  );

  const data: StudentsResponse = {
    students,
    counts: { total: students.length, byDepartment: countsByDepartment },
  };
  cache = { data, ts: Date.now() };
  return data;
}

async function fetchCsvWithRetry(url: string, retries: number, timeoutMs: number): Promise<string> {
  let lastErr: unknown = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const ac = new AbortController();
    const id = setTimeout(() => ac.abort(), timeoutMs);
    try {
      const res = await fetch(url, { next: { revalidate: 60 }, signal: ac.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      const text = await res.text();
      clearTimeout(id);
      return text;
    } catch (e) {
      clearTimeout(id);
      lastErr = e;
      if (attempt < retries) {
        const backoff = 500 * Math.pow(2, attempt);
        await new Promise((r) => setTimeout(r, backoff));
        continue;
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

export function groupByDomain(list: Student[]): Record<string, Student[]> {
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

export type SortOption = "A-Z" | "Department" | "Domain count";

export function sortStudents(list: Student[], by: SortOption): Student[] {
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
