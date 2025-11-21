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

export class FacturePDFGenerator {
  private doc: jsPDF;
  private yPosition: number = 20;
  private margin: number = 20;
  private pageWidth: number;

  // Palette de couleurs modernes (RGB pour jsPDF)
  private colors = {
    primary: [30, 64, 175], // #1e40af - Bleu profond
    secondary: [59, 130, 246], // #3b82f6 - Bleu moyen
    accent: [245, 158, 11], // #f59e0b - Orange/doré
    text: [17, 24, 39], // #111827 - Noir profond
    textLight: [107, 114, 128], // #6b7280 - Gris
    background: [255, 255, 255], // #ffffff - Blanc
    border: [229, 231, 235], // #e5e7eb - Gris clair
    success: [16, 185, 129], // #10b981 - Vert
    cardBg: [248, 250, 252], // #f8fafc - Fond de carte
    headerBg: [30, 64, 175], // #1e40af - Fond d'en-tête
  } as const;

  constructor() {
    this.doc = new jsPDF();
    this.pageWidth = this.doc.internal.pageSize.width;
  }

  private addModernHeader(data: FacturePDFData): void {
    // En-tête moderne avec fond coloré
    this.doc.setFillColor(...this.colors.headerBg);
    this.doc.rect(0, 0, this.pageWidth, 80, "F");

    // Bande d'accent en haut
    this.doc.setFillColor(...this.colors.accent);
    this.doc.rect(0, 0, this.pageWidth, 6, "F");

    // Logo/Nom de l'entreprise
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(28);
    this.doc.text("ALUFANI", this.margin, 35);

    this.doc.setFontSize(14);
    this.doc.setFont("helvetica", "normal");
    this.doc.text("Solutions Aluminium Premium", this.margin, 50);

    // Informations de la facture (côté droit)
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(24);
    this.doc.text(
      `Facture N° ${data.numero_facture}`,
      this.pageWidth - 20,
      35,
      { align: "right" }
    );

    this.doc.setFontSize(12);
    this.doc.setFont("helvetica", "normal");
    this.doc.text(`Date: ${data.date_facture}`, this.pageWidth - 20, 50, {
      align: "right",
    });

    if (data.date_echeance) {
      this.doc.text(
        `Échéance: ${data.date_echeance}`,
        this.pageWidth - 20,
        62,
        { align: "right" }
      );
    }

    this.yPosition = 100;
  }

  private addClientCard(data: FacturePDFData): void {
    if (!data.client) return;

    const cardWidth = 90;
    const cardHeight = 70;

    // Carte client moderne
    this.doc.setFillColor(...this.colors.cardBg);
    this.doc.roundedRect(
      this.margin,
      this.yPosition,
      cardWidth,
      cardHeight,
      3,
      3,
      "F"
    );

    // Bordure colorée
    this.doc.setDrawColor(...this.colors.primary);
    this.doc.setLineWidth(1.5);
    this.doc.roundedRect(
      this.margin,
      this.yPosition,
      cardWidth,
      cardHeight,
      3,
      3,
      "S"
    );

    // En-tête de la carte
    this.doc.setFillColor(...this.colors.primary);
    this.doc.roundedRect(this.margin, this.yPosition, cardWidth, 18, 3, 3, "F");

    // Masquer les coins du bas de l'en-tête
    this.doc.rect(this.margin, this.yPosition + 15, cardWidth, 3, "F");

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(11);
    this.doc.text("FACTURÉ À", this.margin + 5, this.yPosition + 12);

    // Contenu client
    this.doc.setTextColor(...this.colors.text);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(12);
    this.doc.text(
      `${data.client.prenom} ${data.client.nom}`,
      this.margin + 5,
      this.yPosition + 30
    );

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);
    let clientY = this.yPosition + 40;

    const clientInfo = [
      data.client.email,
      data.client.telephone,
      data.client.adresse,
      data.client.ville && data.client.code_postal
        ? `${data.client.code_postal} ${data.client.ville}`
        : null,
    ].filter(Boolean);

    clientInfo.forEach((info, index) => {
      if (info && clientY < this.yPosition + cardHeight - 5) {
        this.doc.text(info, this.margin + 5, clientY);
        clientY += 8;
      }
    });

    this.yPosition += cardHeight + 20;
  }

  private addModernTable(data: FacturePDFData): void {
    if (!data.lignes || data.lignes.length === 0) return;

    const tableStartY = this.yPosition;
    const rowHeight = 12;
    const headerHeight = 16;

    // En-tête du tableau
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(
      this.margin,
      tableStartY,
      this.pageWidth - 2 * this.margin,
      headerHeight,
      "F"
    );

    // Titres des colonnes
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(10);

    const headers = ["DESCRIPTION", "QTÉ", "P.U.", "TVA", "TOTAL"];
    const colPositions = [
      this.margin + 5,
      this.margin + 85,
      this.margin + 105,
      this.margin + 130,
      this.margin + 150,
    ];

    headers.forEach((header, index) => {
      this.doc.text(header, colPositions[index], tableStartY + 10);
    });

    // Lignes du tableau
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);

    data.lignes.forEach((ligne, index) => {
      const rowY = tableStartY + headerHeight + index * rowHeight;

      // Alternance de couleurs
      if (index % 2 === 0) {
        this.doc.setFillColor(...this.colors.cardBg);
        this.doc.rect(
          this.margin,
          rowY,
          this.pageWidth - 2 * this.margin,
          rowHeight,
          "F"
        );
      }

      // Bordures subtiles
      this.doc.setDrawColor(...this.colors.border);
      this.doc.setLineWidth(0.3);
      this.doc.rect(
        this.margin,
        rowY,
        this.pageWidth - 2 * this.margin,
        rowHeight,
        "S"
      );

      // Contenu des cellules
      this.doc.setTextColor(...this.colors.text);

      const total = ligne.quantite * ligne.prix_unitaire;
      const values = [
        ligne.designation.length > 25
          ? ligne.designation.substring(0, 25) + "..."
          : ligne.designation,
        ligne.quantite.toString(),
        `${ligne.prix_unitaire.toFixed(2)}€`,
        `${ligne.taux_tva}%`,
        `${total.toFixed(2)}€`,
      ];

      values.forEach((value, colIndex) => {
        const x = colPositions[colIndex];
        const align = colIndex === 0 ? undefined : { align: "right" as const };
        this.doc.text(value, x, rowY + 8, align);
      });
    });

    this.yPosition =
      tableStartY + headerHeight + data.lignes.length * rowHeight + 20;
  }

  private addModernTotals(data: FacturePDFData): void {
    const totalsX = this.pageWidth - 70;
    const totalsWidth = 60;
    const totalsHeight = 50;

    // Carte des totaux
    this.doc.setFillColor(...this.colors.background);
    this.doc.roundedRect(
      totalsX,
      this.yPosition,
      totalsWidth,
      totalsHeight,
      3,
      3,
      "F"
    );

    this.doc.setDrawColor(...this.colors.success);
    this.doc.setLineWidth(1.5);
    this.doc.roundedRect(
      totalsX,
      this.yPosition,
      totalsWidth,
      totalsHeight,
      3,
      3,
      "S"
    );

    // En-tête des totaux
    this.doc.setFillColor(...this.colors.success);
    this.doc.roundedRect(totalsX, this.yPosition, totalsWidth, 12, 3, 3, "F");
    this.doc.rect(totalsX, this.yPosition + 9, totalsWidth, 3, "F");

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(9);
    this.doc.text("TOTAUX", totalsX + totalsWidth / 2, this.yPosition + 8, {
      align: "center",
    });

    // Lignes des totaux
    this.doc.setTextColor(...this.colors.text);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(9);

    let totalsY = this.yPosition + 20;

    // Sous-total
    this.doc.text("Sous-total HT:", totalsX + 3, totalsY);
    this.doc.text(
      `${data.sous_total.toFixed(2)}€`,
      totalsX + totalsWidth - 3,
      totalsY,
      { align: "right" }
    );
    totalsY += 8;

    // TVA
    this.doc.text("TVA:", totalsX + 3, totalsY);
    this.doc.text(
      `${data.montant_tva.toFixed(2)}€`,
      totalsX + totalsWidth - 3,
      totalsY,
      { align: "right" }
    );
    totalsY += 8;

    // Ligne de séparation
    this.doc.setDrawColor(...this.colors.primary);
    this.doc.setLineWidth(0.5);
    this.doc.line(totalsX + 3, totalsY, totalsX + totalsWidth - 3, totalsY);
    totalsY += 5;

    // Total TTC
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(11);
    this.doc.setTextColor(...this.colors.primary);
    this.doc.text("TOTAL TTC:", totalsX + 3, totalsY);
    this.doc.text(
      `${data.montant_total.toFixed(2)}€`,
      totalsX + totalsWidth - 3,
      totalsY,
      { align: "right" }
    );

    this.yPosition += totalsHeight + 20;
  }

  private addModernFooter(data: FacturePDFData): void {
    const pageHeight = this.doc.internal.pageSize.height;

    // Notes si présentes
    if (data.notes) {
      this.doc.setTextColor(...this.colors.textLight);
      this.doc.setFont("helvetica", "bold");
      this.doc.setFontSize(10);
      this.doc.text("Notes:", this.margin, this.yPosition);

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(9);
      this.doc.text(data.notes, this.margin, this.yPosition + 10);
      this.yPosition += 25;
    }

    // Conditions de paiement
    if (data.conditions_paiement) {
      this.doc.setTextColor(...this.colors.textLight);
      this.doc.setFont("helvetica", "bold");
      this.doc.setFontSize(10);
      this.doc.text("Conditions de paiement:", this.margin, this.yPosition);

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(9);
      this.doc.text(data.conditions_paiement, this.margin, this.yPosition + 10);
      this.yPosition += 25;
    }

    // Pied de page avec bande colorée
    const footerY = pageHeight - 30;
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(0, footerY, this.pageWidth, 30, "F");

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);

    const footerLines = [
      "ALUFANI - Solutions Aluminium Premium",
      "contact@alufani.com | +33 1 23 45 67 89 | www.alufani.com",
      "SIRET: 123 456 789 00012 | TVA: FR12345678901",
    ];

    footerLines.forEach((line, index) => {
      this.doc.text(line, this.pageWidth / 2, footerY + 8 + index * 6, {
        align: "center",
      });
    });
  }

  public async generatePDF(data: FacturePDFData): Promise<Buffer> {
    try {
      // Réinitialiser la position
      this.yPosition = 20;

      // Ajouter tous les éléments modernes
      this.addModernHeader(data);
      this.addClientCard(data);
      this.addModernTable(data);
      this.addModernTotals(data);
      this.addModernFooter(data);

      // Retourner le buffer PDF
      return Buffer.from(this.doc.output("arraybuffer"));
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      throw error;
    }
  }
}
