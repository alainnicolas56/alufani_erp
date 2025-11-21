import { NextRequest, NextResponse } from "next/server";
import { CommandeService } from "@/lib/database/commandeService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log("🔍 API commande appelée avec ID:", params.id);

    const connected = await testConnection();
    if (!connected) {
      console.warn(
        "⚠️ Base de données non disponible, retour de données de test"
      );

      // Données de test pour le développement
      const testCommande = {
        id: parseInt(params.id),
        numero_commande: `CMD-${params.id.padStart(3, "0")}`,
        client_id: 1,
        date_commande: "2024-08-20",
        date_livraison: "2024-08-30",
        statut: "En cours",
        sous_total: 1500.0,
        montant_tva: 315.0,
        montant_total: 1815.0,
        notes: "Commande de test",
        lignes: [
          {
            id: 1,
            commande_id: parseInt(params.id),
            article_id: 1,
            designation: "Ordinateur portable",
            description: "MacBook Pro 16 pouces",
            quantite: 1,
            prix_unitaire: 1500.0,
            taux_tva: 21,
          },
        ],
      };

      return NextResponse.json(testCommande);
    }

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID commande invalide" },
        { status: 400 }
      );
    }

    const commande = await CommandeService.getCommandeById(id);

    if (!commande) {
      return NextResponse.json(
        { error: "Commande non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json(commande);
  } catch (error) {
    console.error("Erreur lors de la récupération de la commande:", error);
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
        { error: "ID commande invalide" },
        { status: 400 }
      );
    }

    const updateData = await request.json();

    // Validation des données
    if (
      updateData.montant_total !== undefined &&
      updateData.montant_total < 0
    ) {
      return NextResponse.json(
        { error: "Le montant total ne peut pas être négatif" },
        { status: 400 }
      );
    }

    const commandeMiseAJour = await CommandeService.updateCommande(
      id,
      updateData
    );

    if (!commandeMiseAJour) {
      return NextResponse.json(
        { error: "Commande non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json(commandeMiseAJour);
  } catch (error) {
    console.error("Erreur lors de la modification de la commande:", error);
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
        { error: "ID commande invalide" },
        { status: 400 }
      );
    }

    const success = await CommandeService.deleteCommande(id);

    if (!success) {
      return NextResponse.json(
        { error: "Commande non trouvée ou impossible à supprimer" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Commande supprimée avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression de la commande:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
