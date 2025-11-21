import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";

// GET - Récupérer toutes les sessions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projet_id = searchParams.get("projet_id");
    const facturee = searchParams.get("facturee");
    const date_debut = searchParams.get("date_debut");
    const date_fin = searchParams.get("date_fin");

    const filters: any = {};
    if (projet_id) filters.projet_id = parseInt(projet_id);
    if (facturee !== null) filters.facturee = facturee === "true";
    if (date_debut) filters.date_debut = date_debut;
    if (date_fin) filters.date_fin = date_fin;

    const sessions = await SessionService.getSessions(filters);
    return NextResponse.json(sessions);
  } catch (error: any) {
    console.error("Erreur lors de la récupération des sessions:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la récupération des sessions",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// POST - Démarrer une nouvelle session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    if (!body.projet_id) {
      return NextResponse.json(
        { error: "Le champ projet_id est requis" },
        { status: 400 }
      );
    }

    const sessionId = await SessionService.startSession(body);
    const session = await SessionService.getSessionById(sessionId);

    return NextResponse.json(session, { status: 201 });
  } catch (error: any) {
    console.error("Erreur lors du démarrage de la session:", error);
    return NextResponse.json(
      {
        error: "Erreur lors du démarrage de la session",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
