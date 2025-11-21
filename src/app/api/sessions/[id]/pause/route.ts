import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";

// POST - Mettre en pause une session
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    await SessionService.pauseSession(id, body.raison);

    return NextResponse.json({ message: "Session mise en pause" });
  } catch (error: any) {
    console.error("Erreur lors de la mise en pause:", error);
    return NextResponse.json(
      { error: error.message || "Erreur lors de la mise en pause" },
      { status: 500 }
    );
  }
}
