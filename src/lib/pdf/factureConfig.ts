import { FactureOverlayGenerator } from "@/lib/pdf/factureOverlayGenerator";

// Exemple de configuration pour ajuster les positions selon votre facture préimprimée

export function createConfiguredGenerator(): FactureOverlayGenerator {
  const generator = new FactureOverlayGenerator();

  // Ajustez ces positions selon votre facture préimprimée
  generator.adjustPositions({
    // Zone client (généralement en haut à gauche)
    client: {
      x: 20, // 20 points de la marge gauche (~7mm)
      y: 70, // 120 points du haut (~42mm)
      width: 80, // Largeur de 80 points (~28mm)
      height: 40, // Hauteur de 40 points (~14mm)
    },

    // Zone infos facture (généralement en haut à droite)
    invoiceInfo: {
      x: 150, // Position à droite
      y: 70, // Même hauteur que client
      width: 50, // Largeur pour numéro/date
      height: 30, // Hauteur suffisante
    },

    // Zone tableau des articles (milieu de page)
    table: {
      startY: 140, // Début du tableau plus bas
      rowHeight: 14, // Espacement entre lignes
      columns: {
        description: { x: 20, width: 100 }, // Description plus large
        quantity: { x: 120, width: 25 }, // Quantité
        unitPrice: { x: 145, width: 30 }, // Prix unitaire
        tva: { x: 175, width: 20 }, // TVA
        total: { x: 195, width: 30 }, // Total
      },
    },

    // Zone totaux (en bas à droite)
    totals: {
      x: 150, // Aligné avec les totaux du tableau
      y: 250, // Position verticale selon votre facture
      width: 50, // Largeur pour les montants
      height: 50, // Hauteur pour sous-total, TVA, total
    },
  });

  return generator;
}

// Exemple d'utilisation dans votre route API :
/*
import { createConfiguredGenerator } from "@/lib/pdf/factureConfig";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  // ... votre code existant ...
  
  // Utiliser le générateur configuré
  const generator = createConfiguredGenerator();
  const pdfBuffer = await generator.generateOverlay(factureData);
  
  // ... reste du code ...
}
*/
