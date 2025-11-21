import { NextRequest, NextResponse } from "next/server";
import { FactureService } from "@/lib/database/factureService";
import { testConnection } from "@/lib/database/mysql";
import { FacturePDFData } from "@/lib/pdf/factureOverlayGenerator";
import { createConfiguredGenerator } from "@/lib/pdf/factureConfig";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: paramId } = await params;
    console.log("📄 Génération PDF pour facture ID:", paramId);

    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const id = parseInt(paramId);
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

    // Préparer les données pour le générateur PDF
    const factureData: FacturePDFData = {
      numero_facture: facture.numero_facture,
      date_facture: facture.date_facture.toISOString().split("T")[0],
      date_echeance: facture.date_echeance?.toISOString().split("T")[0],
      client: facture.client
        ? {
            nom: facture.client.nom,
            prenom: facture.client.prenom || "",
            email: facture.client.email || "",
            telephone: facture.client.telephone,
            adresse: facture.client.adresse,
            ville: facture.client.ville,
            code_postal: facture.client.code_postal,
            pays: facture.client.pays,
            numero_tva: facture.client.numero_tva,
          }
        : undefined,
      lignes: facture.lignes?.map((ligne) => ({
        designation: ligne.designation,
        description: ligne.description,
        quantite: Number(ligne.quantite),
        prix_unitaire: Number(ligne.prix_unitaire),
        taux_tva: Number(ligne.taux_tva),
      })),
      sous_total: Number(facture.sous_total),
      montant_tva: Number(facture.montant_tva),
      montant_total: Number(facture.montant_total),
      notes: facture.notes,
      conditions_paiement: facture.conditions_paiement,
    };

    // Générer le PDF overlay avec configuration personnalisée
    const generator = createConfiguredGenerator();
    const pdfBuffer = await generator.generateOverlay(factureData);

    return new Response(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="facture-${facture.numero_facture}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PDF:", error);
    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
