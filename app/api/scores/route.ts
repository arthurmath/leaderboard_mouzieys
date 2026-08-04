import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getLeaderboardData, saveLeaderboardData } from "@/lib/storage";
import type { LeaderboardData } from "@/lib/config";

export async function GET() {
  const data = await getLeaderboardData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as LeaderboardData;
    const saved = await saveLeaderboardData(body);
    return NextResponse.json(saved);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur de sauvegarde";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
