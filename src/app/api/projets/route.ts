import { NextRequest, NextResponse } from "next/server";
import { ProjetService } from "@/lib/database/projetService";

// GET - Récupérer tous les projets
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const client_id = searchParams.get("client_id");
    const statut = searchParams.get("statut");

    const filters: any = {};
    if (client_id) filters.client_id = parseInt(client_id);
    if (statut) filters.statut = statut;

    const projets = await ProjetService.getProjets(filters);
    return NextResponse.json(projets);
  } catch (error: any) {
    console.error("Erreur lors de la récupération des projets:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la récupération des projets",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// POST - Créer un nouveau projet
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    if (!body.client_id || !body.nom || !body.tarif_horaire) {
      return NextResponse.json(
        { error: "Les champs client_id, nom et tarif_horaire sont requis" },
        { status: 400 }
      );
    }

    const projetId = await ProjetService.createProjet(body);
    const projet = await ProjetService.getProjetById(projetId);

    return NextResponse.json(projet, { status: 201 });
  } catch (error: any) {
    console.error("Erreur lors de la création du projet:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du projet", details: error.message },
      { status: 500 }
    );
  }
}
