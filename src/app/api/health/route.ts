import { NextResponse } from "next/server";
import { getPool, isDatabaseConfigured } from "@/lib/db";

export async function GET() {
  const configured = isDatabaseConfigured();
  let dbConnected = false;

  if (configured) {
    try {
      const pool = getPool();
      if (pool) {
        await pool.query("SELECT 1");
        dbConnected = true;
      }
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    status: "ok",
    service: "portafolio-cv-api",
    database: {
      configured,
      connected: dbConnected,
      mode: dbConnected ? "postgresql" : "local-fallback",
    },
    timestamp: new Date().toISOString(),
  });
}
