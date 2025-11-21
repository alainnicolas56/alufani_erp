import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";

// POST - Reprendre une session en pause
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);

    await SessionService.resumeSession(id);

    return NextResponse.json({ message: "Session reprise" });
  } catch (error: any) {
    console.error("Erreur lors de la reprise:", error);
    return NextResponse.json(
      { error: error.message || "Erreur lors de la reprise" },
      { status: 500 }
    );
  }
}
