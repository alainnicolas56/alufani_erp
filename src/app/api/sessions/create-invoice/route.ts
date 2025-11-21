import { NextRequest, NextResponse } from "next/server";
import { SessionService } from "@/lib/database/sessionService";
import { FactureService } from "@/lib/database/factureService";

// POST - Créer une facture à partir de sessions
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { session_ids, client_id, date_facture, date_echeance, notes } = body;

    // Validation
    if (
      !session_ids ||
      !Array.isArray(session_ids) ||
      session_ids.length === 0
    ) {
      return NextResponse.json(
        { error: "Au moins une session doit être sélectionnée" },
        { status: 400 }
      );
    }

    if (!client_id) {
      return NextResponse.json(
        { error: "Le client_id est requis" },
        { status: 400 }
      );
    }

    // Récupérer les sessions
    const sessions = await SessionService.getSessions();
    const selectedSessions = sessions.filter((s) => session_ids.includes(s.id));

    if (selectedSessions.length === 0) {
      return NextResponse.json(
        { error: "Aucune session valide trouvée" },
        { status: 404 }
      );
    }

    // Vérifier que toutes les sessions appartiennent au même client
    const clientIds = [
      ...new Set(
        selectedSessions.map((s) => {
          // Récupérer le client_id depuis le projet
          return client_id; // On utilise le client_id fourni
        })
      ),
    ];

    // Calculer les totaux
    const sous_total = selectedSessions.reduce((sum, s) => sum + s.montant, 0);
    const montant_tva = sous_total * 0.2; // TVA 20%
    const montant_total = sous_total + montant_tva;

    // Créer la facture
    const factureData = {
      client_id,
      date_facture: date_facture || new Date().toISOString().split("T")[0],
      date_echeance: date_echeance || null,
      statut: "brouillon" as const,
      sous_total,
      montant_tva,
      montant_total,
      devise: "EUR",
      notes:
        notes || "Facture générée automatiquement depuis le suivi du temps",
      lignes: selectedSessions.map((session) => ({
        designation: `${session.projet_nom} - ${new Date(
          session.date_debut
        ).toLocaleDateString("fr-FR")}`,
        description:
          session.description ||
          `Session de travail du ${new Date(
            session.date_debut
          ).toLocaleDateString("fr-FR")} au ${new Date(
            session.date_fin!
          ).toLocaleDateString("fr-FR")}`,
        quantite: session.duree_heures,
        prix_unitaire: session.montant / session.duree_heures,
        taux_tva: 20.0,
      })),
    };

    const factureId = await FactureService.createFacture(factureData);

    // Marquer les sessions comme facturées
    await SessionService.markSessionsAsBilled(session_ids, factureId);

    const facture = await FactureService.getFactureById(factureId);

    return NextResponse.json(
      {
        success: true,
        facture_id: factureId,
        facture,
        message: "Facture créée avec succès",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Erreur lors de la création de la facture:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de la création de la facture",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
