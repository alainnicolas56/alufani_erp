import { FactureOverlayGenerator } from "@/lib/pdf/factureOverlayGenerator";
import jsPDF from "jspdf";

// Outil de calibrage pour ajuster les positions sur votre facture préimprimée
export class FactureCalibrationTool {
  private generator: FactureOverlayGenerator;

  constructor() {
    this.generator = new FactureOverlayGenerator();
  }

  // Générer un PDF de test avec des marqueurs pour calibrer les positions
  async generateCalibrationPDF(): Promise<Uint8Array> {
    const doc = new jsPDF();

    // Grille de référence
    doc.setTextColor(200, 200, 200);
    doc.setFontSize(8);

    // Lignes verticales tous les 20 points
    for (let x = 20; x <= 200; x += 20) {
      doc.line(x, 10, x, 280);
      doc.text(`${x}`, x - 5, 15);
    }

    // Lignes horizontales tous les 20 points
    for (let y = 20; y <= 280; y += 20) {
      doc.line(10, y, 200, y);
      doc.text(`${y}`, 5, y + 2);
    }

    // Marqueurs de zones
    doc.setTextColor(255, 0, 0);
    doc.setFontSize(10);

    // Zone client
    doc.rect(20, 80, 80, 40, "S");
    doc.text("ZONE CLIENT", 22, 78);

    // Zone infos facture
    doc.rect(150, 80, 50, 30, "S");
    doc.text("ZONE FACTURE", 152, 78);

    // Zone tableau
    doc.rect(20, 140, 175, 80, "S");
    doc.text("ZONE TABLEAU", 22, 138);

    // Zone totaux
    doc.rect(150, 250, 50, 50, "S");
    doc.text("ZONE TOTAUX", 152, 248);

    // Instructions
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text("FEUILLE DE CALIBRAGE", 60, 30);
    doc.setFontSize(8);
    doc.text("1. Imprimez cette feuille sur papier normal", 20, 45);
    doc.text("2. Superposez-la sur votre facture préimprimée", 20, 52);
    doc.text("3. Notez les coordonnées exactes de chaque zone", 20, 59);
    doc.text("4. Ajustez les positions dans factureConfig.ts", 20, 66);

    return new Uint8Array(doc.output("arraybuffer") as ArrayBuffer);
  }

  // Générer un PDF de test avec des données factices
  async generateTestOverlay(): Promise<Uint8Array> {
    const testData = {
      numero_facture: "TEST-001",
      date_facture: "2025-08-23",
      date_echeance: "2025-09-23",
      client: {
        nom: "DUPONT",
        prenom: "Jean",
        email: "jean.dupont@email.com",
        telephone: "01 23 45 67 89",
        adresse: "123 Rue de la Paix",
        ville: "Paris",
        code_postal: "75001",
        pays: "France",
        numero_tva: "FR12345678901",
      },
      lignes: [
        {
          designation: "Produit Test 1",
          quantite: 2,
          prix_unitaire: 100.0,
          taux_tva: 20,
        },
        {
          designation: "Service Test 2",
          quantite: 1,
          prix_unitaire: 250.0,
          taux_tva: 20,
        },
        {
          designation: "Article Test 3 avec description longue",
          quantite: 3,
          prix_unitaire: 75.5,
          taux_tva: 10,
        },
      ],
      sous_total: 676.5,
      montant_tva: 110.65,
      montant_total: 787.15,
      notes: "Ceci est une facture de test",
      conditions_paiement: "Paiement à 30 jours",
    };

    return await this.generator.generateOverlay(testData);
  }

  // Ajuster les positions et générer un test
  async testWithPositions(positions: any): Promise<Uint8Array> {
    this.generator.adjustPositions(positions);
    return await this.generateTestOverlay();
  }
}

// Positions courantes pour différents formats de factures standard
export const PRESET_POSITIONS = {
  // Format A4 standard français
  STANDARD_FR: {
    client: { x: 25, y: 85, width: 75, height: 35 },
    invoiceInfo: { x: 145, y: 85, width: 50, height: 25 },
    table: {
      startY: 145,
      rowHeight: 12,
      columns: {
        description: { x: 25, width: 95 },
        quantity: { x: 120, width: 20 },
        unitPrice: { x: 140, width: 25 },
        tva: { x: 165, width: 15 },
        total: { x: 180, width: 25 },
      },
    },
    totals: { x: 145, y: 245, width: 50, height: 45 },
  },

  // Format compact
  COMPACT: {
    client: { x: 20, y: 70, width: 70, height: 30 },
    invoiceInfo: { x: 140, y: 70, width: 45, height: 20 },
    table: {
      startY: 120,
      rowHeight: 10,
      columns: {
        description: { x: 20, width: 90 },
        quantity: { x: 110, width: 18 },
        unitPrice: { x: 128, width: 22 },
        tva: { x: 150, width: 12 },
        total: { x: 162, width: 23 },
      },
    },
    totals: { x: 140, y: 220, width: 45, height: 40 },
  },
};
