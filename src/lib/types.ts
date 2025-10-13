export type Department = "M.Sc CS" | "MCA" | "M.Sc DS";

export interface StudentRaw {
  Timestamp?: string;
  "Email address"?: string;
  Name?: string;
  Department?: Department | string;
  "Interested Domain"?: string;
  Mail?: string;
  Portfolio?: string;
  "Upload Your Resume"?: string;
  // Allow any extra columns gracefully
  [key: string]: string | undefined;
}

export interface Student {
  timestamp: string;
  emailAddress: string;
  name: string;
  department: Department;
  interestedDomain: string; // can be comma-separated list
  mail: string; // preferred email to contact
  portfolio?: string;
  resume?: string;
}

export interface StudentsResponse {
  students: Student[];
  counts: {
    total: number;
    byDepartment: Record<Department, number>;
  };
}

export const DEPARTMENT_ORDER: Department[] = ["M.Sc CS", "MCA", "M.Sc DS"];

export const DEPARTMENT_THEME: Record<Department, { primary: string; ring: string }> = {
  "M.Sc CS": { primary: "blue-600", ring: "blue-300" },
  MCA: { primary: "green-600", ring: "green-300" },
  "M.Sc DS": { primary: "orange-600", ring: "orange-300" },
};

export type SortOption = "A-Z" | "Department" | "Domain count";
