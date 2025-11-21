import jsPDF from "jspdf";

export interface FacturePDFData {
  numero_facture: string;
  date_facture: string;
  date_echeance?: string;
  client?: {
    nom: string;
    prenom: string;
    email: string;
    telephone?: string;
    adresse?: string;
    ville?: string;
    code_postal?: string;
    pays?: string;
    numero_tva?: string;
  };
  lignes?: Array<{
    designation: string;
    description?: string;
    quantite: number;
    prix_unitaire: number;
    taux_tva: number;
  }>;
  sous_total: number;
  montant_tva: number;
  montant_total: number;
  notes?: string;
  conditions_paiement?: string;
}

export class FactureOverlayGenerator {
  private doc: jsPDF;
  private yPosition: number = 20;
  private margin: number = 20;
  private pageWidth: number;

  // Positions spécifiques pour l'overlay (à ajuster selon votre facture préimprimée)
  private positions = {
    // Zone client (en haut à gauche généralement)
    client: {
      x: 20,
      y: 60, // Position à ajuster selon votre facture
      width: 80,
      height: 40,
    },

    // Zone des informations de facture (en haut à droite généralement)
    invoiceInfo: {
      x: 140,
      y: 60,
      width: 60,
      height: 30,
    },

    // Zone du tableau (milieu de page)
    table: {
      startY: 120, // Position à ajuster selon votre facture
      rowHeight: 12,
      columns: {
        description: { x: 20, width: 90 },
        quantity: { x: 110, width: 20 },
        unitPrice: { x: 130, width: 25 },
        tva: { x: 155, width: 20 },
        total: { x: 175, width: 25 },
      },
    },

    // Zone des totaux (en bas à droite)
    totals: {
      x: 140,
      y: 220, // Position à ajuster selon votre facture
      width: 60,
      height: 60,
    },
  };

  constructor() {
    this.doc = new jsPDF();
    this.pageWidth = this.doc.internal.pageSize.width;
  }

  private addClientInfo(data: FacturePDFData): void {
    if (!data.client) return;

    const { client: pos } = this.positions;

    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(10);

    let y = pos.y;

    // Nom du client
    this.doc.text(`${data.client.prenom} ${data.client.nom}`, pos.x, y);
    y += 8;

    // Informations client
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);

    const clientInfo = [
      data.client.email,
      data.client.telephone,
      data.client.adresse,
      data.client.ville && data.client.code_postal
        ? `${data.client.code_postal} ${data.client.ville}`
        : null,
    ].filter(Boolean);

    clientInfo.forEach((info) => {
      if (info && y < pos.y + pos.height) {
        this.doc.text(info, pos.x, y);
        y += 6;
      }
    });
  }

  private addInvoiceInfo(data: FacturePDFData): void {
    const { invoiceInfo: pos } = this.positions;

    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(10);

    let y = pos.y;

    // Numéro de facture
    this.doc.text(data.numero_facture, pos.x, y);
    y += 8;

    // Date
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);
    this.doc.text(data.date_facture, pos.x, y);
    y += 6;

    // Échéance si présente
    if (data.date_echeance) {
      this.doc.text(data.date_echeance, pos.x, y);
    }
  }

  private addTableData(data: FacturePDFData): void {
    if (!data.lignes || data.lignes.length === 0) return;

    const { table: tablePos } = this.positions;

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);

    // Couleurs pour le tableau
    const headerColor = { r: 20, g: 43, b: 111 }; // #142B6F (bleu)
    const alternateRowColor = { r: 225, g: 222, b: 229 }; // #E1DEE5 (gris clair)

    // Ajouter l'en-tête avec fond bleu
    const headerY = tablePos.startY - tablePos.rowHeight;

    // Fond bleu pour l'en-tête
    this.doc.setFillColor(headerColor.r, headerColor.g, headerColor.b);
    this.doc.rect(
      tablePos.columns.description.x - 2,
      headerY - tablePos.rowHeight + 2,
      tablePos.columns.description.width +
        tablePos.columns.quantity.width +
        tablePos.columns.unitPrice.width +
        tablePos.columns.tva.width +
        tablePos.columns.total.width +
        4,
      tablePos.rowHeight,
      "F"
    );

    // Texte blanc pour l'en-tête
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.text("Description", tablePos.columns.description.x, headerY);
    this.doc.text(
      "Qté",
      tablePos.columns.quantity.x + tablePos.columns.quantity.width - 5,
      headerY,
      { align: "right" }
    );
    this.doc.text(
      "P.U.",
      tablePos.columns.unitPrice.x + tablePos.columns.unitPrice.width - 5,
      headerY,
      { align: "right" }
    );
    this.doc.text(
      "TVA",
      tablePos.columns.tva.x + tablePos.columns.tva.width - 5,
      headerY,
      { align: "right" }
    );
    this.doc.text(
      "Total",
      tablePos.columns.total.x + tablePos.columns.total.width - 5,
      headerY,
      { align: "right" }
    );

    // Remettre les paramètres pour les lignes de données
    this.doc.setFont("helvetica", "normal");
    this.doc.setTextColor(0, 0, 0);

    data.lignes.forEach((ligne, index) => {
      const rowY = tablePos.startY + index * tablePos.rowHeight;

      // Fond alterné pour les lignes (index pair = gris, impair = blanc)
      if (index % 2 === 1) {
        this.doc.setFillColor(
          alternateRowColor.r,
          alternateRowColor.g,
          alternateRowColor.b
        );
        this.doc.rect(
          tablePos.columns.description.x - 2,
          rowY - tablePos.rowHeight + 2,
          tablePos.columns.description.width +
            tablePos.columns.quantity.width +
            tablePos.columns.unitPrice.width +
            tablePos.columns.tva.width +
            tablePos.columns.total.width +
            4,
          tablePos.rowHeight,
          "F"
        );
      }

      // Description
      const description =
        ligne.designation.length > 35
          ? ligne.designation.substring(0, 35) + "..."
          : ligne.designation;
      this.doc.text(description, tablePos.columns.description.x, rowY);

      // Quantité (alignée à droite)
      this.doc.text(
        ligne.quantite.toString(),
        tablePos.columns.quantity.x + tablePos.columns.quantity.width - 5,
        rowY,
        { align: "right" }
      );

      // Prix unitaire (aligné à droite)
      this.doc.text(
        `${ligne.prix_unitaire.toFixed(2)}`,
        tablePos.columns.unitPrice.x + tablePos.columns.unitPrice.width - 5,
        rowY,
        { align: "right" }
      );

      // TVA (aligné à droite)
      this.doc.text(
        `${ligne.taux_tva}%`,
        tablePos.columns.tva.x + tablePos.columns.tva.width - 5,
        rowY,
        { align: "right" }
      );

      // Total (aligné à droite)
      const total = ligne.quantite * ligne.prix_unitaire;
      this.doc.text(
        `${total.toFixed(2)}`,
        tablePos.columns.total.x + tablePos.columns.total.width - 5,
        rowY,
        { align: "right" }
      );
    });
  }

  private addTotals(data: FacturePDFData): void {
    const { totals: pos } = this.positions;

    // Couleurs pour les totaux (inversées par rapport au tableau)
    const totalColor = { r: 20, g: 43, b: 111 }; // #142B6F (bleu) pour le total
    const tvaColor = { r: 225, g: 222, b: 229 }; // #E1DEE5 (gris clair) pour la TVA
    // Sous-total en blanc (pas de fond)

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);

    let y = pos.y;
    const rowHeight = 12;

    // Sous-total HT (fond blanc - pas de couleur de fond)
    this.doc.setTextColor(0, 0, 0);
    this.doc.text("Sous-total HT:", pos.x, y);
    this.doc.text(`${data.sous_total.toFixed(2)} €`, pos.x + pos.width - 5, y, {
      align: "right",
    });
    y += rowHeight;

    // TVA (fond gris clair)
    this.doc.setFillColor(tvaColor.r, tvaColor.g, tvaColor.b);
    this.doc.rect(pos.x - 2, y - rowHeight + 2, pos.width + 4, rowHeight, "F");

    this.doc.setTextColor(0, 0, 0);
    this.doc.text("TVA:", pos.x, y);
    this.doc.text(
      `${data.montant_tva.toFixed(2)} €`,
      pos.x + pos.width - 5,
      y,
      { align: "right" }
    );
    y += rowHeight;

    // Total TTC (fond bleu, texte blanc)
    this.doc.setFillColor(totalColor.r, totalColor.g, totalColor.b);
    this.doc.rect(pos.x - 2, y - rowHeight + 2, pos.width + 4, rowHeight, "F");

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(10);
    this.doc.text("TOTAL TTC:", pos.x, y);
    this.doc.text(
      `${data.montant_total.toFixed(2)} €`,
      pos.x + pos.width - 5,
      y,
      { align: "right" }
    );

    // Remettre la couleur de texte par défaut
    this.doc.setTextColor(0, 0, 0);
  }

  // Méthode pour ajuster les positions selon votre facture préimprimée
  public adjustPositions(newPositions: Partial<typeof this.positions>): void {
    this.positions = { ...this.positions, ...newPositions };
  }

  async generateOverlay(data: FacturePDFData): Promise<Uint8Array> {
    // Générer seulement les données variables
    this.addClientInfo(data);
    this.addInvoiceInfo(data);
    this.addTableData(data);
    this.addTotals(data);

    return new Uint8Array(this.doc.output("arraybuffer") as ArrayBuffer);
  }
}

// Export de l'ancienne classe pour compatibilité
export { FactureOverlayGenerator as FacturePDFGenerator };
