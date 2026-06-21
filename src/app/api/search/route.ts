import { NextResponse } from "next/server";
import { searchContent } from "@/lib/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";

  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const results = searchContent(q);
  return NextResponse.json({ results });
}
