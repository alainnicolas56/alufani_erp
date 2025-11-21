import jsPDF from "jspdf";
import * as fs from "fs";
import * as path from "path";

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

  // Palette de couleurs inspirée de Canva (RGB pour jsPDF)
  private colors = {
    primary: [100, 32, 255], // #6420ff - Violet Canva
    secondary: [0, 196, 204], // #00c4cc - Cyan Canva
    accent: [125, 42, 231], // #7d2ae7 - Violet foncé
    text: [28, 28, 28], // #1c1c1c - Noir moderne
    textLight: [102, 102, 102], // #666666 - Gris moderne
    background: [255, 255, 255], // #ffffff - Blanc
    border: [240, 240, 240], // #f0f0f0 - Gris très clair
    success: [0, 196, 204], // #00c4cc - Cyan pour les totaux
    cardBg: [252, 252, 254], // #fcfcfe - Fond de carte très léger
    headerBg: [100, 32, 255], // #6420ff - Fond d'en-tête violet
  } as const;

  constructor() {
    this.doc = new jsPDF();
    this.pageWidth = this.doc.internal.pageSize.width;
  }

  private addModernHeader(data: FacturePDFData): void {
    // Fond blanc moderne
    this.doc.setFillColor(255, 255, 255);
    this.doc.rect(0, 0, this.pageWidth, 90, "F");

    // Bande colorée supérieure avec style Canva
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(0, 0, this.pageWidth, 5, "F");

    // Accent décoratif - petit rectangle coloré
    this.doc.setFillColor(...this.colors.secondary);
    this.doc.rect(this.margin, 15, 40, 3, "F");

    // Accent décoratif côté droit - petit carré
    this.doc.setFillColor(...this.colors.accent);
    this.doc.rect(this.pageWidth - 30, 15, 15, 15, "F");

    // Logo de l'entreprise
    try {
      const logoPath = path.join(process.cwd(), "public", "img", "alufani.png");
      if (fs.existsSync(logoPath)) {
        const logoData = fs.readFileSync(logoPath);
        const logoBase64 = logoData.toString("base64");
        const logoDataUri = `data:image/png;base64,${logoBase64}`;

        // Ajouter le logo (taille ajustée)
        this.doc.addImage(logoDataUri, "PNG", this.margin, 25, 30, 15);

        // Texte "ALUFANI ERP System" sous le logo
        this.doc.setTextColor(...this.colors.primary);
        this.doc.setFont("helvetica", "normal");
        this.doc.setFontSize(8);
        this.doc.text("ALUFANI ERP System", this.margin, 50);
      } else {
        // Fallback si le logo n'est pas trouvé
        this.doc.setTextColor(...this.colors.primary);
        this.doc.setFont("helvetica", "bold");
        this.doc.setFontSize(24);
        this.doc.text("ALUFANI", this.margin, 40);

        this.doc.setTextColor(...this.colors.secondary);
        this.doc.setFontSize(8);
        this.doc.setFont("helvetica", "normal");
        this.doc.text("ERP System", this.margin, 55);
      }
    } catch (error) {
      // Fallback en cas d'erreur
      this.doc.setTextColor(...this.colors.primary);
      this.doc.setFont("helvetica", "bold");
      this.doc.setFontSize(24);
      this.doc.text("ALUFANI", this.margin, 40);

      this.doc.setTextColor(...this.colors.secondary);
      this.doc.setFontSize(8);
      this.doc.setFont("helvetica", "normal");
      this.doc.text("ERP System", this.margin, 55);
    }

    // Badge moderne pour le numéro de facture avec fond coloré
    const badgeX = this.pageWidth - 120;
    const badgeY = 25;
    const badgeWidth = 100;
    const badgeHeight = data.date_echeance ? 45 : 35; // Plus haut si échéance

    // Fond du badge
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(badgeX, badgeY, badgeWidth, badgeHeight, "F");

    // Petit accent sur le badge
    this.doc.setFillColor(...this.colors.secondary);
    this.doc.rect(badgeX, badgeY, badgeWidth, 3, "F");

    // Texte du badge - aligné à gauche dans le cadre
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(9);
    this.doc.text(`FACTURE N° ${data.numero_facture}`, badgeX + 5, badgeY + 15);

    // Date de création
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);
    this.doc.text(`Date: ${data.date_facture}`, badgeX + 5, badgeY + 25);

    // Échéance dans le cadre si présente
    if (data.date_echeance) {
      this.doc.text(`Échéance: ${data.date_echeance}`, badgeX + 5, badgeY + 35);
    }

    this.yPosition = 85; // Remonter la position
  }

  private addClientCard(data: FacturePDFData): void {
    if (!data.client) return;

    const cardWidth = 80; // Réduire la largeur
    const cardHeight = 50; // Réduire la hauteur

    // Carte client moderne avec fond léger
    this.doc.setFillColor(...this.colors.cardBg);
    this.doc.rect(this.margin, this.yPosition, cardWidth, cardHeight, "F");

    // Bordure colorée
    this.doc.setDrawColor(...this.colors.primary);
    this.doc.setLineWidth(2);
    this.doc.rect(this.margin, this.yPosition, cardWidth, cardHeight, "S");

    // En-tête de la carte
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(this.margin, this.yPosition, cardWidth, 14, "F"); // Réduire l'en-tête

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(8); // Réduire la taille
    this.doc.text("FACTURÉ À", this.margin + 3, this.yPosition + 9);

    // Contenu client
    this.doc.setTextColor(...this.colors.text);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(9); // Réduire la taille
    this.doc.text(
      `${data.client.prenom} ${data.client.nom}`,
      this.margin + 3,
      this.yPosition + 23
    );

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(7); // Réduire la taille
    let clientY = this.yPosition + 30; // Réduire l'espacement

    const clientInfo = [
      data.client.email,
      data.client.telephone,
      data.client.adresse,
      data.client.ville && data.client.code_postal
        ? `${data.client.code_postal} ${data.client.ville}`
        : null,
    ].filter(Boolean);

    clientInfo.forEach((info) => {
      if (info && clientY < this.yPosition + cardHeight - 3) {
        this.doc.text(info, this.margin + 3, clientY);
        clientY += 6; // Réduire l'interligne
      }
    });

    this.yPosition += cardHeight + 15; // Réduire l'espacement après
  }

  private addModernTable(data: FacturePDFData): void {
    if (!data.lignes || data.lignes.length === 0) return;

    const tableStartY = this.yPosition;
    const rowHeight = 14;
    const headerHeight = 20;

    // Fond du conteneur de tableau avec style Canva
    this.doc.setFillColor(248, 249, 250);
    this.doc.rect(
      this.margin - 5,
      tableStartY - 5,
      this.pageWidth - 2 * this.margin + 10,
      headerHeight + data.lignes.length * rowHeight + 10,
      "F"
    );

    // En-tête du tableau
    this.doc.setFillColor(...this.colors.primary);
    this.doc.rect(
      this.margin,
      tableStartY,
      this.pageWidth - 2 * this.margin,
      headerHeight,
      "F"
    );

    // Accent coloré sous l'en-tête
    this.doc.setFillColor(...this.colors.secondary);
    this.doc.rect(
      this.margin,
      tableStartY + headerHeight,
      this.pageWidth - 2 * this.margin,
      2,
      "F"
    );

    // Titres des colonnes
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(9);

    const headers = ["DESCRIPTION", "QTÉ", "P.U.", "TVA", "TOTAL"];
    const colPositions = [
      this.margin + 5,
      this.margin + 85,
      this.margin + 105,
      this.margin + 130,
      this.margin + 150,
    ];

    headers.forEach((header, index) => {
      this.doc.text(header, colPositions[index], tableStartY + 13);
    });

    // Lignes du tableau
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);

    data.lignes.forEach((ligne, index) => {
      const rowY = tableStartY + headerHeight + 2 + index * rowHeight;

      // Alternance de couleurs
      if (index % 2 === 0) {
        this.doc.setFillColor(255, 255, 255);
      } else {
        this.doc.setFillColor(250, 251, 252);
      }

      this.doc.rect(
        this.margin,
        rowY,
        this.pageWidth - 2 * this.margin,
        rowHeight,
        "F"
      );

      // Bordure légère
      this.doc.setDrawColor(240, 240, 240);
      this.doc.setLineWidth(0.3);
      this.doc.line(
        this.margin,
        rowY + rowHeight,
        this.pageWidth - this.margin,
        rowY + rowHeight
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
      tableStartY + headerHeight + 2 + data.lignes.length * rowHeight + 20;
  }

  private addModernTotals(data: FacturePDFData): void {
    const totalsX = this.pageWidth - 70;
    const totalsWidth = 60;
    const totalsHeight = 50;

    // Carte des totaux
    this.doc.setFillColor(...this.colors.background);
    this.doc.rect(totalsX, this.yPosition, totalsWidth, totalsHeight, "F");

    this.doc.setDrawColor(...this.colors.success);
    this.doc.setLineWidth(2);
    this.doc.rect(totalsX, this.yPosition, totalsWidth, totalsHeight, "S");

    // En-tête des totaux
    this.doc.setFillColor(...this.colors.success);
    this.doc.rect(totalsX, this.yPosition, totalsWidth, 12, "F");

    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(8);
    this.doc.text("TOTAUX", totalsX + totalsWidth / 2, this.yPosition + 8, {
      align: "center",
    });

    // Lignes des totaux
    this.doc.setTextColor(...this.colors.text);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);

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
    this.doc.setFontSize(9);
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
      this.doc.setFontSize(8);
      this.doc.text("Notes:", this.margin, this.yPosition);

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(7);
      this.doc.text(data.notes, this.margin, this.yPosition + 10);
      this.yPosition += 25;
    }

    // Conditions de paiement
    if (data.conditions_paiement) {
      this.doc.setTextColor(...this.colors.textLight);
      this.doc.setFont("helvetica", "bold");
      this.doc.setFontSize(8);
      this.doc.text("Conditions de paiement:", this.margin, this.yPosition);

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(7);
      this.doc.text(data.conditions_paiement, this.margin, this.yPosition + 10);
      this.yPosition += 25;
    }

    // Pied de page avec bande colorée Canva
    const footerY = pageHeight - 30;
    this.doc.setFillColor(...this.colors.secondary);
    this.doc.rect(0, footerY, this.pageWidth, 3, "F");

    this.doc.setTextColor(...this.colors.textLight);
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(7);
    this.doc.text(
      "ALUFANI - Solutions Aluminium Premium",
      this.pageWidth / 2,
      footerY + 15,
      { align: "center" }
    );
  }

  async generatePDF(data: FacturePDFData): Promise<Uint8Array> {
    this.addModernHeader(data);
    this.addClientCard(data);
    this.addModernTable(data);
    this.addModernTotals(data);
    this.addModernFooter(data);

    return new Uint8Array(this.doc.output("arraybuffer") as ArrayBuffer);
  }
}
