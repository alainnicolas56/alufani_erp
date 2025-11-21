import { NextRequest, NextResponse } from "next/server";
import { FactureService } from "@/lib/database/factureService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID facture invalide" },
        { status: 400 }
      );
    }

    const facture = await FactureService.getFactureById(id);

    if (!facture) {
      return NextResponse.json(
        { error: "Facture non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json(facture);
  } catch (error) {
    console.error("Erreur lors de la récupération de la facture:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID facture invalide" },
        { status: 400 }
      );
    }

    const factureData = await request.json();
    await FactureService.updateFacture(id, factureData);

    return NextResponse.json({ message: "Facture mise à jour avec succès" });
  } catch (error) {
    console.error("Erreur lors de la mise à jour de la facture:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID facture invalide" },
        { status: 400 }
      );
    }

    await FactureService.deleteFacture(id);

    return NextResponse.json({ message: "Facture supprimée avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression de la facture:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
