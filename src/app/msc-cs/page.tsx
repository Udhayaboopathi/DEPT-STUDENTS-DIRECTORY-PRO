import StudentsPage from "../(students)/StudentsPage";
import type { Department } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  return (
    <StudentsPage title="M.Sc Computer Science Students" department={"M.Sc CS" as Department} query={sp as any} />
  );
}
