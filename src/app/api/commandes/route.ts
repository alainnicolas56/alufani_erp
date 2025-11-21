import { NextRequest, NextResponse } from "next/server";
import { CommandeService } from "@/lib/database/commandeService";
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
      numero_commande: searchParams.get("numero_commande") || undefined,
      statut: searchParams.get("statut") || undefined,
      client_id: searchParams.get("client_id")
        ? parseInt(searchParams.get("client_id")!)
        : undefined,
    };

    const commandes = await CommandeService.getCommandes(filters);
    return NextResponse.json(commandes);
  } catch (error) {
    console.error("Erreur lors de la récupération des commandes:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("📝 Début de POST /api/commandes");

    const connected = await testConnection();
    if (!connected) {
      console.error("❌ Échec de connexion à la base de données");
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }
    console.log("✅ Connexion à la base de données OK");

    const commandeData = await request.json();
    console.log("📦 Données reçues:", JSON.stringify(commandeData, null, 2));

    // Validation simple
    if (!commandeData.client_id) {
      console.error("❌ client_id manquant");
      return NextResponse.json(
        { error: "Client ID est requis" },
        { status: 400 }
      );
    }
    console.log("✅ Validation des données OK");

    // Générer un numéro de commande si absent
    if (!commandeData.numero_commande) {
      commandeData.numero_commande = `CMD-${Date.now()}`;
    }

    console.log("🔄 Appel de CommandeService.createCommande...");
    const nouvelleCommande = await CommandeService.createCommande(commandeData);
    console.log("✅ Commande créée avec succès:", nouvelleCommande.id);

    return NextResponse.json(nouvelleCommande, { status: 201 });
  } catch (error: any) {
    console.error(
      "❌ Erreur complète lors de la création de la commande:",
      error
    );
    console.error("❌ Stack trace:", error?.stack);
    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        details: error?.message || "Erreur inconnue",
      },
      { status: 500 }
    );
  }
}
