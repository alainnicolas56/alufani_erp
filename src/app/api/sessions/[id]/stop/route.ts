import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";

// POST - Terminer une session
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    await SessionService.stopSession(id, body.notes);

    return NextResponse.json({ message: "Session terminée" });
  } catch (error: any) {
    console.error("Erreur lors de l'arrêt:", error);
    return NextResponse.json(
      { error: error.message || "Erreur lors de l'arrêt" },
      { status: 500 }
    );
  }
}
