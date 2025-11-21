import { NextRequest, NextResponse } from "next/server";
import { ProjetService } from "@/lib/database/projetService";

// GET - Récupérer les statistiques d'un projet
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const stats = await ProjetService.getProjetStats(id);

    return NextResponse.json(stats);
  } catch (error: any) {
    console.error("Erreur lors de la récupération des statistiques:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la récupération des statistiques",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
