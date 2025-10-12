import StudentsPage from "../(students)/StudentsPage";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  return <StudentsPage title="All Students" query={sp as any} />;
}
