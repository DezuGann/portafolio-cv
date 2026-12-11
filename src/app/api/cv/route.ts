import { NextResponse } from "next/server";
import { getCVData } from "@/lib/cv-repository";

export async function GET() {
  const result = await getCVData();
  return NextResponse.json(result);
}
