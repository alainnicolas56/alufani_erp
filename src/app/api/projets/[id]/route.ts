import { NextRequest, NextResponse } from "next/server";
import { ProjetService } from "@/lib/database/projetService";

// GET - Récupérer un projet par ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const projet = await ProjetService.getProjetById(id);

    if (!projet) {
      return NextResponse.json(
        { error: "Projet introuvable" },
        { status: 404 }
      );
    }

    return NextResponse.json(projet);
  } catch (error: any) {
    console.error("Erreur lors de la récupération du projet:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la récupération du projet",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// PUT - Mettre à jour un projet
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    const success = await ProjetService.updateProjet(id, body);

    if (!success) {
      return NextResponse.json(
        { error: "Projet introuvable ou aucune modification" },
        { status: 404 }
      );
    }

    const projet = await ProjetService.getProjetById(id);
    return NextResponse.json(projet);
  } catch (error: any) {
    console.error("Erreur lors de la mise à jour du projet:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la mise à jour du projet",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE - Supprimer un projet
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const success = await ProjetService.deleteProjet(id);

    if (!success) {
      return NextResponse.json(
        { error: "Projet introuvable" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Projet supprimé avec succès" });
  } catch (error: any) {
    console.error("Erreur lors de la suppression du projet:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la suppression du projet",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
