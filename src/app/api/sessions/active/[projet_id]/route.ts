import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";

// GET - Récupérer la session active d'un projet
export async function GET(
  request: NextRequest,
  { params }: { params: { projet_id: string } }
) {
  try {
    const projet_id = parseInt(params.projet_id);
    const session = await SessionService.getActiveSession(projet_id);

    if (!session) {
      return NextResponse.json({ session: null });
    }

    return NextResponse.json(session);
  } catch (error: any) {
    console.error(
      "Erreur lors de la récupération de la session active:",
      error
    );
    return NextResponse.json(
      {
        error: "Erreur lors de la récupération de la session active",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
