import { NextRequest, NextResponse } from "next/server";
import { getCVData } from "@/lib/cv-repository";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const { data, source } = await getCVData();

  const projects =
    category && category !== "Todos"
      ? data.projects.filter((p) => p.category.toLowerCase() === category.toLowerCase())
      : data.projects;

  return NextResponse.json({
    projects,
    total: projects.length,
    source,
  });
}
