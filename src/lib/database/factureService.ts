import { executeQuery } from "@/lib/database/mysql";
import {
  Facture,
  LigneFacture,
  FactureFilters,
  NouvelleFactureData,
  Client,
} from "@/types/database";

export class FactureService {
  // Générer un numéro de facture unique
  static async generateNumeroFacture(): Promise<string> {
    const annee = new Date().getFullYear();
    const query = `
      SELECT COUNT(*) as count 
      FROM factures 
      WHERE YEAR(date_facture) = ?
    `;

    const result = await executeQuery<{ count: number }>(query, [
      annee.toString(),
    ]);
    const numero = (result[0].count + 1).toString().padStart(4, "0");
    return `FAC${annee}${numero}`;
  }

  // Créer une nouvelle facture avec ses lignes
  static async createFacture(
    factureData: NouvelleFactureData
  ): Promise<number> {
    try {
      console.log("🔄 FactureService.createFacture - Début", factureData);

      // Générer le numéro de facture
      console.log("🔄 Génération du numéro de facture...");
      const numeroFacture = await this.generateNumeroFacture();
      console.log("✅ Numéro de facture généré:", numeroFacture);

      // Calculer les totaux
      let sousTotal = 0;
      let montantTva = 0;

      factureData.lignes.forEach((ligne) => {
        const montantLigne = ligne.quantite * ligne.prix_unitaire;
        const tvaLigne = (montantLigne * ligne.taux_tva) / 100;
        sousTotal += montantLigne;
        montantTva += tvaLigne;
      });

      const montantTotal = sousTotal + montantTva;
      console.log("✅ Totaux calculés:", {
        sousTotal,
        montantTva,
        montantTotal,
      });

      // Insérer la facture
      const queryFacture = `
        INSERT INTO factures (
          numero_facture, client_id, date_facture, date_echeance,
          sous_total, montant_tva, montant_total, notes, conditions_paiement
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const paramsFacture = [
        numeroFacture,
        factureData.client_id.toString(),
        factureData.date_facture,
        factureData.date_echeance || null,
        sousTotal,
        montantTva,
        montantTotal,
        factureData.notes || null,
        factureData.conditions_paiement || null,
      ];

      console.log("🔄 Insertion de la facture...", {
        queryFacture,
        paramsFacture,
      });
      const resultFacture = (await executeQuery(
        queryFacture,
        paramsFacture
      )) as any;
      const factureId = resultFacture.insertId;
      console.log("✅ Facture insérée avec ID:", factureId);

      // Insérer les lignes de facture
      console.log("🔄 Insertion des lignes de facture...");
      for (let i = 0; i < factureData.lignes.length; i++) {
        const ligne = factureData.lignes[i];
        const montantLigne = ligne.quantite * ligne.prix_unitaire;
        const montantTvaLigne = (montantLigne * ligne.taux_tva) / 100;

        console.log(`🔄 Insertion ligne ${i + 1}:`, ligne);
        const queryLigne = `
          INSERT INTO lignes_facture (
            facture_id, article_id, designation, description, quantite,
            prix_unitaire, taux_tva
          ) VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const paramsLigne = [
          factureId.toString(),
          ligne.article_id?.toString() || null,
          ligne.designation,
          ligne.description || null,
          ligne.quantite,
          ligne.prix_unitaire,
          ligne.taux_tva,
        ];

        console.log(`🔄 Paramètres ligne ${i + 1}:`, paramsLigne);
        await executeQuery(queryLigne, paramsLigne);
        console.log(`✅ Ligne ${i + 1} insérée`);
      }

      return factureId;
    } catch (error) {
      console.error("Erreur lors de la création de la facture:", error);
      throw error;
    }
  }

  // Récupérer toutes les factures avec filtres
  static async getFactures(filters: FactureFilters = {}): Promise<Facture[]> {
    let query = `
      SELECT f.*, c.nom as client_nom, c.prenom as client_prenom
      FROM factures f
      LEFT JOIN clients c ON f.client_id = c.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filters.statut) {
      query += ` AND f.statut = ?`;
      params.push(filters.statut);
    }

    if (filters.client_id) {
      query += ` AND f.client_id = ?`;
      params.push(filters.client_id.toString());
    }

    if (filters.date_debut) {
      query += ` AND f.date_facture >= ?`;
      params.push(filters.date_debut);
    }

    if (filters.date_fin) {
      query += ` AND f.date_facture <= ?`;
      params.push(filters.date_fin);
    }

    if (filters.numero_facture) {
      query += ` AND f.numero_facture LIKE ?`;
      params.push(`%${filters.numero_facture}%`);
    }

    query += ` ORDER BY f.date_facture DESC, f.numero_facture DESC`;

    return await executeQuery<Facture>(query, params);
  }

  // Récupérer une facture par ID avec ses lignes et client
  static async getFactureById(id: number): Promise<Facture | null> {
    // Récupérer la facture avec les infos client
    const queryFacture = `
      SELECT f.*, 
             c.nom, c.prenom, c.email, c.telephone, c.adresse, 
             c.ville, c.code_postal, c.pays, c.numero_tva
      FROM factures f
      LEFT JOIN clients c ON f.client_id = c.id
      WHERE f.id = ?
    `;

    const factureResults = await executeQuery<any>(queryFacture, [
      id.toString(),
    ]);
    if (factureResults.length === 0) return null;

    const factureData = factureResults[0];

    // Récupérer les lignes de facture
    const queryLignes = `
      SELECT lf.*, a.designation as article_designation, a.unite as article_unite
      FROM lignes_facture lf
      LEFT JOIN articles a ON lf.article_id = a.id
      WHERE lf.facture_id = ?
      ORDER BY lf.id
    `;

    const lignes = await executeQuery<LigneFacture>(queryLignes, [
      id.toString(),
    ]);

    // Construire l'objet facture complet
    const facture: Facture = {
      ...factureData,
      client: {
        id: factureData.client_id,
        nom: factureData.nom,
        prenom: factureData.prenom,
        email: factureData.email,
        telephone: factureData.telephone,
        adresse: factureData.adresse,
        ville: factureData.ville,
        code_postal: factureData.code_postal,
        pays: factureData.pays,
        numero_tva: factureData.numero_tva,
      } as Client,
      lignes,
    };

    return facture;
  }

  // Mettre à jour le statut d'une facture
  static async updateStatutFacture(
    id: number,
    nouveauStatut: string
  ): Promise<boolean> {
    const query = `UPDATE factures SET statut = ? WHERE id = ?`;
    const result = (await executeQuery(query, [
      nouveauStatut,
      id.toString(),
    ])) as any;
    return result.affectedRows > 0;
  }

  // Marquer une facture comme payée
  static async marquerFacturePayee(
    id: number,
    methodePaiement: string,
    referencePaiement?: string
  ): Promise<boolean> {
    const query = `
      UPDATE factures 
      SET statut = 'payee', 
          methode_paiement = ?, 
          reference_paiement = ?, 
          date_paiement = NOW() 
      WHERE id = ?
    `;

    const params = [methodePaiement, referencePaiement || null, id.toString()];

    const result = (await executeQuery(query, params)) as any;
    return result.affectedRows > 0;
  }

  // Supprimer une facture (uniquement si statut brouillon)
  static async deleteFacture(id: number): Promise<boolean> {
    // Vérifier le statut
    const checkQuery = `SELECT statut FROM factures WHERE id = ?`;
    const checkResult = await executeQuery<{ statut: string }>(checkQuery, [
      id.toString(),
    ]);

    if (checkResult.length === 0 || checkResult[0].statut !== "brouillon") {
      return false;
    }

    // Supprimer les lignes puis la facture
    await executeQuery(`DELETE FROM lignes_facture WHERE facture_id = ?`, [
      id.toString(),
    ]);
    const result = (await executeQuery(`DELETE FROM factures WHERE id = ?`, [
      id.toString(),
    ])) as any;

    return result.affectedRows > 0;
  }

  // Obtenir les statistiques des factures
  static async getFacturesStats(): Promise<{
    total: number;
    en_attente: number;
    payees: number;
    chiffre_affaires_mois: number;
    chiffre_affaires_annee: number;
  }> {
    const queries = [
      "SELECT COUNT(*) as total FROM factures",
      "SELECT COUNT(*) as en_attente FROM factures WHERE statut IN ('brouillon', 'envoyee')",
      "SELECT COUNT(*) as payees FROM factures WHERE statut = 'payee'",
      `SELECT COALESCE(SUM(montant_total), 0) as ca_mois 
       FROM factures 
       WHERE statut = 'payee' 
       AND YEAR(date_facture) = YEAR(NOW()) 
       AND MONTH(date_facture) = MONTH(NOW())`,
      `SELECT COALESCE(SUM(montant_total), 0) as ca_annee 
       FROM factures 
       WHERE statut = 'payee' 
       AND YEAR(date_facture) = YEAR(NOW())`,
    ];

    const [
      totalResult,
      enAttenteResult,
      payeesResult,
      caMoisResult,
      caAnneeResult,
    ] = await Promise.all([
      executeQuery<{ total: number }>(queries[0]),
      executeQuery<{ en_attente: number }>(queries[1]),
      executeQuery<{ payees: number }>(queries[2]),
      executeQuery<{ ca_mois: number }>(queries[3]),
      executeQuery<{ ca_annee: number }>(queries[4]),
    ]);

    return {
      total: totalResult[0].total,
      en_attente: enAttenteResult[0].en_attente,
      payees: payeesResult[0].payees,
      chiffre_affaires_mois: caMoisResult[0].ca_mois,
      chiffre_affaires_annee: caAnneeResult[0].ca_annee,
    };
  }
}
