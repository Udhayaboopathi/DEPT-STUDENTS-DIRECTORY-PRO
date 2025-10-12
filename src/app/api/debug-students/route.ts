import { fetchStudents } from "@/lib/fetchStudents";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await fetchStudents(true);
    return NextResponse.json({ ok: true, total: data.counts.total, counts: data.counts, sample: data.students.slice(0, 5) });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 500 });
  }
}
