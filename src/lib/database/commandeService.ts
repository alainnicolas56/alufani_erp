import { executeQuery } from "@/lib/database/mysql";
import { Commande, LigneCommande } from "@/types/database";

export class CommandeService {
  // Récupérer toutes les commandes avec filtres optionnels
  static async getCommandes(
    filters: {
      numero_commande?: string;
      statut?: string;
      client_id?: number;
    } = {}
  ): Promise<Commande[]> {
    let query = `
      SELECT 
        c.*,
        cl.nom as client_nom,
        cl.prenom as client_prenom,
        cl.email as client_email
      FROM commandes c
      LEFT JOIN clients cl ON c.client_id = cl.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filters.numero_commande) {
      query += ` AND c.numero_commande LIKE ?`;
      params.push(`%${filters.numero_commande}%`);
    }

    if (filters.statut) {
      query += ` AND c.statut = ?`;
      params.push(filters.statut);
    }

    if (filters.client_id) {
      query += ` AND c.client_id = ?`;
      params.push(filters.client_id);
    }

    query += ` ORDER BY c.date_creation DESC`;

    const rows = await executeQuery(query, params);

    // Pour chaque commande, récupérer les lignes
    const commandes = await Promise.all(
      rows.map(async (row: any) => {
        const lignesQuery = `
          SELECT lc.*, a.designation as article_designation
          FROM lignes_commande lc
          LEFT JOIN articles a ON lc.article_id = a.id
          WHERE lc.commande_id = ?
        `;
        const lignes = await executeQuery(lignesQuery, [row.id]);

        return {
          id: row.id,
          numero_commande: row.numero_commande,
          client_id: row.client_id,
          date_commande: row.date_commande,
          date_livraison_prevue: row.date_livraison_prevue,
          statut: row.statut,
          sous_total: parseFloat(row.sous_total) || 0,
          montant_tva: parseFloat(row.montant_tva) || 0,
          montant_total: parseFloat(row.montant_total) || 0,
          devise: row.devise,
          notes: row.notes,
          adresse_livraison: row.adresse_livraison,
          transporteur: row.transporteur,
          numero_suivi: row.numero_suivi,
          date_creation: row.date_creation,
          date_modification: row.date_modification,
          lignes: lignes.map((ligne: any) => ({
            id: ligne.id,
            commande_id: ligne.commande_id,
            article_id: ligne.article_id,
            designation: ligne.designation,
            quantite: parseFloat(ligne.quantite),
            prix_unitaire: parseFloat(ligne.prix_unitaire),
            taux_tva: parseFloat(ligne.taux_tva),
            montant_ht: parseFloat(ligne.montant_ht),
            montant_tva: parseFloat(ligne.montant_tva),
            montant_ttc: parseFloat(ligne.montant_ttc),
          })),
          client: row.client_nom
            ? {
                id: row.client_id,
                nom: row.client_nom,
                prenom: row.client_prenom,
                email: row.client_email,
                actif: true,
                date_creation: new Date(),
                date_modification: new Date(),
              }
            : undefined,
        };
      })
    );

    return commandes;
  }

  // Récupérer une commande par son ID
  static async getCommandeById(id: number): Promise<Commande | null> {
    const query = `
      SELECT 
        c.*,
        cl.nom as client_nom,
        cl.prenom as client_prenom,
        cl.email as client_email
      FROM commandes c
      LEFT JOIN clients cl ON c.client_id = cl.id
      WHERE c.id = ?
    `;

    const rows = await executeQuery(query, [id]);

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];

    // Récupérer les lignes de commande
    const lignesQuery = `
      SELECT lc.*, a.designation as article_designation
      FROM lignes_commande lc
      LEFT JOIN articles a ON lc.article_id = a.id
      WHERE lc.commande_id = ?
    `;
    const lignes = await executeQuery(lignesQuery, [id]);

    return {
      id: row.id,
      numero_commande: row.numero_commande,
      client_id: row.client_id,
      date_commande: row.date_commande,
      date_livraison_prevue: row.date_livraison_prevue,
      statut: row.statut,
      sous_total: parseFloat(row.sous_total) || 0,
      montant_tva: parseFloat(row.montant_tva) || 0,
      montant_total: parseFloat(row.montant_total) || 0,
      devise: row.devise,
      notes: row.notes,
      adresse_livraison: row.adresse_livraison,
      transporteur: row.transporteur,
      numero_suivi: row.numero_suivi,
      date_creation: row.date_creation,
      date_modification: row.date_modification,
      lignes: lignes.map((ligne: any) => ({
        id: ligne.id,
        commande_id: ligne.commande_id,
        article_id: ligne.article_id,
        designation: ligne.designation,
        quantite: parseFloat(ligne.quantite),
        prix_unitaire: parseFloat(ligne.prix_unitaire),
        taux_tva: parseFloat(ligne.taux_tva),
        montant_ht: parseFloat(ligne.montant_ht),
        montant_tva: parseFloat(ligne.montant_tva),
        montant_ttc: parseFloat(ligne.montant_ttc),
      })),
      client: row.client_nom
        ? {
            id: row.client_id,
            nom: row.client_nom,
            prenom: row.client_prenom,
            email: row.client_email,
            actif: true,
            date_creation: new Date(),
            date_modification: new Date(),
          }
        : undefined,
    };
  }

  // Créer une nouvelle commande
  static async createCommande(commandeData: any): Promise<Commande> {
    try {
      console.log("🔄 CommandeService.createCommande - Début");

      // Calculer les totaux à partir des lignes
      const lignes = commandeData.lignes || [];
      console.log("📊 Lignes reçues:", lignes.length);

      const sous_total = lignes.reduce(
        (sum: number, ligne: any) => sum + (ligne.total_ligne || 0),
        0
      );
      const montant_tva = sous_total * 0.21; // TVA belge standard
      const montant_total = sous_total + montant_tva;

      console.log("💰 Totaux calculés:", {
        sous_total,
        montant_tva,
        montant_total,
      });

      // Combiner l'adresse complète
      const adresse_complete = [
        commandeData.adresse_livraison,
        commandeData.code_postal_livraison,
        commandeData.ville_livraison,
        commandeData.pays_livraison,
      ]
        .filter(Boolean)
        .join(", ");

      console.log("📍 Adresse complète:", adresse_complete);

      const query = `
        INSERT INTO commandes (
          numero_commande,
          client_id,
          date_commande,
          date_livraison_prevue,
          statut,
          sous_total,
          montant_tva,
          montant_total,
          devise,
          notes,
          adresse_livraison
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const params = [
        commandeData.numero_commande,
        commandeData.client_id,
        commandeData.date_commande || new Date(),
        commandeData.date_livraison_prevue,
        commandeData.statut || "brouillon",
        sous_total,
        montant_tva,
        montant_total,
        commandeData.devise || "EUR",
        commandeData.notes,
        adresse_complete || commandeData.adresse_livraison,
      ];

      console.log("🗃️ Insertion commande avec params:", params);
      const result = await executeQuery(query, params);
      const insertId = (result as any).insertId;
      console.log("✅ Commande insérée avec ID:", insertId);

      // Insérer les lignes de commande une par une
      if (lignes.length > 0) {
        console.log("📝 Insertion des lignes de commande...");

        const ligneQuery = `
          INSERT INTO lignes_commande (
            commande_id,
            article_id,
            designation,
            quantite,
            prix_unitaire,
            taux_tva
          ) VALUES (?, ?, ?, ?, ?, ?)
        `;

        for (let i = 0; i < lignes.length; i++) {
          const ligne = lignes[i];
          console.log(`📄 Insertion ligne ${i + 1}:`, ligne);

          const ligneParams = [
            insertId,
            ligne.article_id,
            ligne.designation,
            ligne.quantite,
            ligne.prix_unitaire,
            21.0, // TVA belge
          ];

          await executeQuery(ligneQuery, ligneParams);
          console.log(`✅ Ligne ${i + 1} insérée`);
        }
      }

      console.log("🔍 Récupération de la commande créée...");
      const nouvelleCommande = await this.getCommandeById(insertId);
      console.log("✅ CommandeService.createCommande - Terminé");

      return nouvelleCommande as Commande;
    } catch (error) {
      console.error("❌ Erreur dans CommandeService.createCommande:", error);
      throw error;
    }
  }

  // Mettre à jour une commande
  static async updateCommande(
    id: number,
    commandeData: Partial<Commande>
  ): Promise<Commande | null> {
    const setParts: string[] = [];
    const params: any[] = [];

    if (commandeData.numero_commande !== undefined) {
      setParts.push("numero_commande = ?");
      params.push(commandeData.numero_commande);
    }

    if (commandeData.client_id !== undefined) {
      setParts.push("client_id = ?");
      params.push(commandeData.client_id);
    }

    if (commandeData.date_commande !== undefined) {
      setParts.push("date_commande = ?");
      params.push(commandeData.date_commande);
    }

    if (commandeData.date_livraison_prevue !== undefined) {
      setParts.push("date_livraison_prevue = ?");
      params.push(commandeData.date_livraison_prevue);
    }

    if (commandeData.statut !== undefined) {
      setParts.push("statut = ?");
      params.push(commandeData.statut);
    }

    if (commandeData.sous_total !== undefined) {
      setParts.push("sous_total = ?");
      params.push(commandeData.sous_total);
    }

    if (commandeData.montant_tva !== undefined) {
      setParts.push("montant_tva = ?");
      params.push(commandeData.montant_tva);
    }

    if (commandeData.montant_total !== undefined) {
      setParts.push("montant_total = ?");
      params.push(commandeData.montant_total);
    }

    if (commandeData.devise !== undefined) {
      setParts.push("devise = ?");
      params.push(commandeData.devise);
    }

    if (commandeData.notes !== undefined) {
      setParts.push("notes = ?");
      params.push(commandeData.notes);
    }

    if (commandeData.adresse_livraison !== undefined) {
      setParts.push("adresse_livraison = ?");
      params.push(commandeData.adresse_livraison);
    }

    if (commandeData.transporteur !== undefined) {
      setParts.push("transporteur = ?");
      params.push(commandeData.transporteur);
    }

    if (commandeData.numero_suivi !== undefined) {
      setParts.push("numero_suivi = ?");
      params.push(commandeData.numero_suivi);
    }

    if (setParts.length === 0) {
      return this.getCommandeById(id);
    }

    setParts.push("date_modification = NOW()");
    params.push(id);

    const query = `UPDATE commandes SET ${setParts.join(", ")} WHERE id = ?`;
    await executeQuery(query, params);

    return this.getCommandeById(id);
  }

  // Supprimer une commande
  static async deleteCommande(id: number): Promise<boolean> {
    try {
      // D'abord supprimer les lignes de commande associées
      await executeQuery("DELETE FROM lignes_commande WHERE commande_id = ?", [
        id,
      ]);

      // Puis supprimer la commande
      const result = await executeQuery("DELETE FROM commandes WHERE id = ?", [
        id,
      ]);
      return (result as any).affectedRows > 0;
    } catch (error) {
      console.error("Erreur lors de la suppression de la commande:", error);
      return false;
    }
  }

  // Récupérer les lignes d'une commande
  static async getLignesCommande(commandeId: number): Promise<LigneCommande[]> {
    const query = `
      SELECT 
        lc.*,
        a.designation as article_designation,
        a.description as article_description
      FROM lignes_commande lc
      LEFT JOIN articles a ON lc.article_id = a.id
      WHERE lc.commande_id = ?
      ORDER BY lc.id
    `;

    const rows = await executeQuery(query, [commandeId]);

    return rows.map((row: any) => ({
      id: row.id,
      commande_id: row.commande_id,
      article_id: row.article_id,
      designation: row.designation,
      description: row.description,
      quantite: parseFloat(row.quantite),
      prix_unitaire: parseFloat(row.prix_unitaire),
      taux_tva: parseFloat(row.taux_tva),
      montant_ht: parseFloat(row.montant_ht),
      montant_tva: parseFloat(row.montant_tva),
      montant_ttc: parseFloat(row.montant_ttc),
      article: row.article_designation
        ? {
            id: row.article_id,
            designation: row.article_designation,
            description: row.article_description,
            prix_unitaire: parseFloat(row.prix_unitaire),
            taux_tva: parseFloat(row.taux_tva),
            actif: true,
            date_creation: new Date(),
            date_modification: new Date(),
          }
        : undefined,
    }));
  }
}
