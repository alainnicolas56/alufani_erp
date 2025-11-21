import { NextRequest, NextResponse } from "next/server";
import { FactureService } from "@/lib/database/factureService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(request: NextRequest) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const filters = {
      statut: searchParams.get("statut") || undefined,
      client_id: searchParams.get("client_id")
        ? parseInt(searchParams.get("client_id")!)
        : undefined,
      date_debut: searchParams.get("date_debut") || undefined,
      date_fin: searchParams.get("date_fin") || undefined,
      numero_facture: searchParams.get("numero_facture") || undefined,
    };

    const factures = await FactureService.getFactures(filters);
    return NextResponse.json(factures);
  } catch (error) {
    console.error("Erreur lors de la récupération des factures:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("📋 Début de la création de facture API");

    const connected = await testConnection();
    if (!connected) {
      console.error("❌ Impossible de se connecter à la base de données");
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    console.log("✅ Connexion à la base de données réussie");

    const factureData = await request.json();
    console.log("📋 Données reçues:", factureData);

    // Validation des données requises
    if (!factureData.client_id) {
      console.error("❌ ID client manquant");
      return NextResponse.json(
        { error: "L'ID du client est requis" },
        { status: 400 }
      );
    }

    if (!factureData.date_facture) {
      console.error("❌ Date facture manquante");
      return NextResponse.json(
        { error: "La date de facture est requise" },
        { status: 400 }
      );
    }

    if (!factureData.lignes || factureData.lignes.length === 0) {
      console.error("❌ Aucune ligne de facture");
      return NextResponse.json(
        { error: "Au moins une ligne de facture est requise" },
        { status: 400 }
      );
    }

    console.log("✅ Validation des données de base réussie");

    // Validation des lignes
    for (const ligne of factureData.lignes) {
      if (!ligne.designation) {
        console.error("❌ Désignation manquante pour une ligne:", ligne);
        return NextResponse.json(
          { error: "Toutes les lignes doivent avoir une désignation" },
          { status: 400 }
        );
      }
      if (ligne.quantite <= 0) {
        console.error("❌ Quantité invalide pour une ligne:", ligne);
        return NextResponse.json(
          { error: "Les quantités doivent être supérieures à 0" },
          { status: 400 }
        );
      }
      if (ligne.prix_unitaire < 0) {
        console.error("❌ Prix unitaire invalide pour une ligne:", ligne);
        return NextResponse.json(
          { error: "Les prix unitaires ne peuvent pas être négatifs" },
          { status: 400 }
        );
      }
    }

    console.log("✅ Validation des lignes réussie");

    console.log("🔄 Création de la facture via FactureService...");
    const factureId = await FactureService.createFacture(factureData);
    console.log("✅ Facture créée avec ID:", factureId);

    console.log("🔄 Récupération de la facture créée...");
    const nouvelleFacture = await FactureService.getFactureById(factureId);
    console.log("✅ Facture récupérée:", nouvelleFacture);

    return NextResponse.json(
      {
        id: factureId,
        numero_facture: nouvelleFacture?.numero_facture,
        message: "Facture créée avec succès",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Erreur lors de la création de la facture:", error);
    console.error(
      "❌ Stack trace:",
      error instanceof Error ? error.stack : "Unknown error"
    );
    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
