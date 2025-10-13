import { fetchStudents } from "@/lib/fetchStudents";
import type { Department, SortOption } from "@/lib/types";
import StudentsPageClient from "@/components/StudentsPageClient";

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
    const initialData = await fetchStudents();

    return (
      <StudentsPageClient
        title={title}
        department={department}
        query={query}
        initialData={initialData}
      />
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
