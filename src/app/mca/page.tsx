import StudentsPage from "../(students)/StudentsPage";
import type { Department } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  return <StudentsPage title="MCA Students" department={"MCA" as Department} query={sp as any} />;
}
