import { jsPDF } from "jspdf";

// Types pour les données de facture
export interface ClientData {
  nom: string;
  prenom: string;
  adresse: string;
  ville: string;
  codePostal: string;
  pays: string;
  email: string;
  telephone: string;
  numeroTVA?: string;
}

export interface LigneFactureData {
  designation: string;
  description: string;
  quantite: number;
  prixUnitaire: number;
  tauxTVA: number;
}

export interface FactureData {
  numero: string;
  date: string;
  dateEcheance?: string;
  client: ClientData;
  lignes: LigneFactureData[];
  notes?: string;
  conditionsPaiement?: string;
}

export interface EntrepriseData {
  nom: string;
  adresse: string;
  ville: string;
  codePostal: string;
  pays: string;
  telephone: string;
  email: string;
  siret?: string;
  numeroTVA?: string;
  logo?: string;
}

// Données de l'entreprise ALUFANI
export const ALUFANI_DATA: EntrepriseData = {
  nom: "ALUFANI",
  adresse: "123 Avenue de l'Innovation",
  ville: "Paris",
  codePostal: "75001",
  pays: "France",
  telephone: "+33 1 23 45 67 89",
  email: "contact@alufani.fr",
  siret: "12345678901234",
  numeroTVA: "FR12345678901",
};

export class FacturePDFGenerator {
  private doc: jsPDF;
  private factureData: FactureData;
  private entrepriseData: EntrepriseData;
  private currentY: number = 20;
  private pageHeight: number = 297; // A4 height in mm
  private margin: number = 20;

  constructor(factureData: FactureData, entrepriseData: EntrepriseData) {
    this.doc = new jsPDF();
    this.factureData = factureData;
    this.entrepriseData = entrepriseData;
  }

  // Générer et télécharger le PDF
  public generatePDF(): void {
    this.addHeader();
    this.addFactureInfo();
    this.addClientInfo();
    this.addLignesFacture();
    this.addTotaux();
    this.addNotes();
    this.addFooter();

    // Télécharger le fichier
    this.doc.save(`Facture_${this.factureData.numero}.pdf`);
  }

  // Prévisualiser le PDF dans un nouvel onglet
  public previewPDF(): void {
    this.addHeader();
    this.addFactureInfo();
    this.addClientInfo();
    this.addLignesFacture();
    this.addTotaux();
    this.addNotes();
    this.addFooter();

    // Ouvrir dans un nouvel onglet
    const pdfUrl = this.doc.output("bloburl");
    window.open(pdfUrl, "_blank");
  }

  // Ajouter l'en-tête avec logo et informations entreprise
  private addHeader(): void {
    // Logo et nom de l'entreprise
    this.doc.setFontSize(24);
    this.doc.setFont("helvetica", "bold");
    this.doc.setTextColor(41, 98, 255); // Couleur bleue
    this.doc.text(this.entrepriseData.nom, this.margin, this.currentY);

    // Informations entreprise (à droite)
    this.doc.setFontSize(10);
    this.doc.setFont("helvetica", "normal");
    this.doc.setTextColor(0, 0, 0);

    const entrepriseInfo = [
      this.entrepriseData.adresse,
      `${this.entrepriseData.codePostal} ${this.entrepriseData.ville}`,
      this.entrepriseData.pays,
      `Tél: ${this.entrepriseData.telephone}`,
      `Email: ${this.entrepriseData.email}`,
    ];

    if (this.entrepriseData.siret) {
      entrepriseInfo.push(`SIRET: ${this.entrepriseData.siret}`);
    }
    if (this.entrepriseData.numeroTVA) {
      entrepriseInfo.push(`TVA: ${this.entrepriseData.numeroTVA}`);
    }

    let yPos = this.currentY - 5;
    entrepriseInfo.forEach((line) => {
      this.doc.text(line, 210 - this.margin, yPos, { align: "right" });
      yPos += 4;
    });

    this.currentY = Math.max(this.currentY + 30, yPos + 10);
  }

  // Ajouter les informations de facture
  private addFactureInfo(): void {
    // Titre FACTURE
    this.doc.setFontSize(20);
    this.doc.setFont("helvetica", "bold");
    this.doc.setTextColor(41, 98, 255);
    this.doc.text("FACTURE", this.margin, this.currentY);

    // Numéro et dates
    this.doc.setFontSize(12);
    this.doc.setFont("helvetica", "bold");
    this.doc.setTextColor(0, 0, 0);

    const factureInfo = [
      `Numéro: ${this.factureData.numero}`,
      `Date: ${this.formatDate(this.factureData.date)}`,
    ];

    if (this.factureData.dateEcheance) {
      factureInfo.push(
        `Échéance: ${this.formatDate(this.factureData.dateEcheance)}`
      );
    }

    let yPos = this.currentY;
    factureInfo.forEach((line) => {
      this.doc.text(line, 210 - this.margin, yPos, { align: "right" });
      yPos += 6;
    });

    this.currentY += 25;
  }

  // Ajouter les informations client
  private addClientInfo(): void {
    // Titre
    this.doc.setFontSize(14);
    this.doc.setFont("helvetica", "bold");
    this.doc.text("Facturé à:", this.margin, this.currentY);

    this.currentY += 8;

    // Informations client
    this.doc.setFontSize(11);
    this.doc.setFont("helvetica", "normal");

    const clientInfo = [
      `${this.factureData.client.nom} ${this.factureData.client.prenom}`.trim(),
      this.factureData.client.adresse,
      `${this.factureData.client.codePostal} ${this.factureData.client.ville}`,
      this.factureData.client.pays,
    ];

    if (this.factureData.client.email) {
      clientInfo.push(`Email: ${this.factureData.client.email}`);
    }
    if (this.factureData.client.telephone) {
      clientInfo.push(`Tél: ${this.factureData.client.telephone}`);
    }
    if (this.factureData.client.numeroTVA) {
      clientInfo.push(`TVA: ${this.factureData.client.numeroTVA}`);
    }

    clientInfo.forEach((line) => {
      if (line.trim()) {
        this.doc.text(line, this.margin, this.currentY);
        this.currentY += 5;
      }
    });

    this.currentY += 10;
  }

  // Ajouter le tableau des lignes de facture
  private addLignesFacture(): void {
    // En-têtes du tableau
    const headers = ["Désignation", "Qté", "Prix Unit.", "TVA", "Montant HT"];
    const colWidths = [80, 20, 25, 20, 25];
    const tableWidth = colWidths.reduce((sum, width) => sum + width, 0);

    // Vérifier s'il y a assez de place pour le tableau
    if (this.currentY + 50 > this.pageHeight - this.margin) {
      this.addNewPage();
    }

    // Dessiner les en-têtes
    this.doc.setFillColor(41, 98, 255);
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(10);

    this.doc.rect(this.margin, this.currentY, tableWidth, 8, "F");

    let xPos = this.margin + 2;
    headers.forEach((header, index) => {
      this.doc.text(header, xPos, this.currentY + 5.5);
      xPos += colWidths[index];
    });

    this.currentY += 8;

    // Dessiner les lignes
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFont("helvetica", "normal");

    this.factureData.lignes.forEach((ligne, index) => {
      // Vérifier s'il faut une nouvelle page
      if (this.currentY + 20 > this.pageHeight - this.margin) {
        this.addNewPage();
      }

      const montantLigne = ligne.quantite * ligne.prixUnitaire;

      // Couleur de fond alternée
      if (index % 2 === 0) {
        this.doc.setFillColor(245, 245, 245);
        this.doc.rect(this.margin, this.currentY, tableWidth, 6, "F");
      }

      const rowData = [
        ligne.designation,
        ligne.quantite.toString(),
        `${ligne.prixUnitaire.toFixed(2)} €`,
        `${ligne.tauxTVA}%`,
        `${montantLigne.toFixed(2)} €`,
      ];

      xPos = this.margin + 2;
      rowData.forEach((data, colIndex) => {
        if (colIndex === 0) {
          // Désignation - peut être sur plusieurs lignes
          const lines = this.doc.splitTextToSize(data, colWidths[colIndex] - 4);
          let yOffset = 0;
          lines.forEach((line: string) => {
            this.doc.text(line, xPos, this.currentY + 4 + yOffset);
            yOffset += 4;
          });
        } else {
          // Autres colonnes - alignement à droite pour les montants
          const align = colIndex > 1 ? "right" : "left";
          const textX =
            align === "right" ? xPos + colWidths[colIndex] - 2 : xPos;
          this.doc.text(data, textX, this.currentY + 4, { align });
        }
        xPos += colWidths[colIndex];
      });

      // Ajouter la description si elle existe
      if (ligne.description && ligne.description.trim()) {
        this.currentY += 6;
        this.doc.setFont("helvetica", "italic");
        this.doc.setFontSize(9);
        this.doc.setTextColor(100, 100, 100);
        const descLines = this.doc.splitTextToSize(
          ligne.description,
          colWidths[0] - 4
        );
        descLines.forEach((line: string) => {
          this.doc.text(line, this.margin + 2, this.currentY + 3);
          this.currentY += 3;
        });
        this.doc.setFont("helvetica", "normal");
        this.doc.setFontSize(10);
        this.doc.setTextColor(0, 0, 0);
      }

      this.currentY += 6;
    });

    // Ligne de séparation
    this.doc.setDrawColor(200, 200, 200);
    this.doc.line(
      this.margin,
      this.currentY,
      this.margin + tableWidth,
      this.currentY
    );
    this.currentY += 5;
  }

  // Ajouter les totaux
  private addTotaux(): void {
    const sousTotal = this.calculerSousTotal();
    const totalTVA = this.calculerTotalTVA();
    const total = sousTotal + totalTVA;

    // Positionnement à droite
    const xPos = 210 - this.margin - 60;

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(11);

    // Sous-total HT
    this.doc.text("Sous-total HT:", xPos, this.currentY);
    this.doc.text(`${sousTotal.toFixed(2)} €`, xPos + 50, this.currentY, {
      align: "right",
    });
    this.currentY += 6;

    // TVA
    this.doc.text("TVA:", xPos, this.currentY);
    this.doc.text(`${totalTVA.toFixed(2)} €`, xPos + 50, this.currentY, {
      align: "right",
    });
    this.currentY += 6;

    // Ligne de séparation
    this.doc.setDrawColor(0, 0, 0);
    this.doc.line(xPos, this.currentY, xPos + 50, this.currentY);
    this.currentY += 3;

    // Total TTC
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(14);
    this.doc.text("Total TTC:", xPos, this.currentY);
    this.doc.text(`${total.toFixed(2)} €`, xPos + 50, this.currentY, {
      align: "right",
    });

    this.currentY += 15;
  }

  // Ajouter les notes et conditions
  private addNotes(): void {
    if (this.factureData.notes || this.factureData.conditionsPaiement) {
      // Vérifier s'il y a assez de place
      if (this.currentY + 30 > this.pageHeight - this.margin) {
        this.addNewPage();
      }

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(10);

      if (this.factureData.notes) {
        this.doc.setFont("helvetica", "bold");
        this.doc.text("Notes:", this.margin, this.currentY);
        this.currentY += 5;

        this.doc.setFont("helvetica", "normal");
        const notesLines = this.doc.splitTextToSize(
          this.factureData.notes,
          170
        );
        notesLines.forEach((line: string) => {
          this.doc.text(line, this.margin, this.currentY);
          this.currentY += 4;
        });
        this.currentY += 5;
      }

      if (this.factureData.conditionsPaiement) {
        this.doc.setFont("helvetica", "bold");
        this.doc.text("Conditions de paiement:", this.margin, this.currentY);
        this.currentY += 5;

        this.doc.setFont("helvetica", "normal");
        const conditionsLines = this.doc.splitTextToSize(
          this.factureData.conditionsPaiement,
          170
        );
        conditionsLines.forEach((line: string) => {
          this.doc.text(line, this.margin, this.currentY);
          this.currentY += 4;
        });
      }
    }
  }

  // Ajouter le pied de page
  private addFooter(): void {
    const footerY = this.pageHeight - 15;

    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(8);
    this.doc.setTextColor(100, 100, 100);

    // Ligne de séparation
    this.doc.setDrawColor(200, 200, 200);
    this.doc.line(this.margin, footerY - 5, 210 - this.margin, footerY - 5);

    // Texte du pied de page
    const footerText = `${this.entrepriseData.nom} - ${this.entrepriseData.email} - ${this.entrepriseData.telephone}`;
    this.doc.text(footerText, 105, footerY, { align: "center" });
  }

  // Ajouter une nouvelle page
  private addNewPage(): void {
    this.doc.addPage();
    this.currentY = this.margin;
  }

  // Calculer le sous-total HT
  private calculerSousTotal(): number {
    return this.factureData.lignes.reduce((total, ligne) => {
      return total + ligne.quantite * ligne.prixUnitaire;
    }, 0);
  }

  // Calculer le total TVA
  private calculerTotalTVA(): number {
    return this.factureData.lignes.reduce((total, ligne) => {
      const montantLigne = ligne.quantite * ligne.prixUnitaire;
      const tvaLigne = (montantLigne * ligne.tauxTVA) / 100;
      return total + tvaLigne;
    }, 0);
  }

  // Formater une date
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR");
  }
}
