import { executeQuery } from "./mysql";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface Projet {
  id?: number;
  client_id: number;
  nom: string;
  description?: string;
  tarif_horaire: number;
  statut: "actif" | "en_pause" | "termine" | "annule";
  date_debut?: string;
  date_fin_prevue?: string;
  date_fin_reelle?: string;
  temps_estime_heures?: number;
  temps_total_secondes?: number;
  budget_max?: number;
  notes?: string;
  date_creation?: string;
  date_modification?: string;
  // Champs calculés
  client_nom?: string;
  temps_total_heures?: number;
  montant_total?: number;
}

export interface SessionTravail {
  id?: number;
  projet_id: number;
  tache_id?: number;
  date_debut: string;
  date_fin?: string;
  duree_secondes?: number;
  statut: "en_cours" | "en_pause" | "terminee";
  description?: string;
  notes?: string;
  facturee: boolean;
  facture_id?: number;
  date_creation?: string;
  date_modification?: string;
  // Champs calculés
  projet_nom?: string;
  tache_nom?: string;
  duree_heures?: number;
}

export interface PauseSession {
  id?: number;
  session_id: number;
  date_debut_pause: string;
  date_fin_pause?: string;
  duree_secondes?: number;
  raison?: string;
  date_creation?: string;
}

export class ProjetService {
  // Créer un nouveau projet
  static async createProjet(projet: Projet): Promise<number> {
    const query = `
      INSERT INTO projets (
        client_id, nom, description, tarif_horaire, statut,
        date_debut, date_fin_prevue, temps_estime_heures, budget_max, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      projet.client_id,
      projet.nom,
      projet.description || null,
      projet.tarif_horaire,
      projet.statut || "actif",
      projet.date_debut || null,
      projet.date_fin_prevue || null,
      projet.temps_estime_heures || null,
      projet.budget_max || null,
      projet.notes || null,
    ];

    const result = await executeQuery<ResultSetHeader>(query, values);
    return result.insertId;
  }

  // Obtenir tous les projets avec informations client
  static async getProjets(filters?: {
    client_id?: number;
    statut?: string;
  }): Promise<Projet[]> {
    let query = `
      SELECT 
        p.*,
        c.nom as client_nom,
        ROUND(p.temps_total_secondes / 3600, 2) as temps_total_heures,
        ROUND((p.temps_total_secondes / 3600) * p.tarif_horaire, 2) as montant_total
      FROM projets p
      LEFT JOIN clients c ON p.client_id = c.id
      WHERE 1=1
    `;

    const values: any[] = [];

    if (filters?.client_id) {
      query += " AND p.client_id = ?";
      values.push(filters.client_id);
    }

    if (filters?.statut) {
      query += " AND p.statut = ?";
      values.push(filters.statut);
    }

    query += " ORDER BY p.date_creation DESC";

    const result = await executeQuery<RowDataPacket[]>(query, values);
    return result as Projet[];
  }

  // Obtenir un projet par ID
  static async getProjetById(id: number): Promise<Projet | null> {
    const query = `
      SELECT 
        p.*,
        c.nom as client_nom,
        ROUND(p.temps_total_secondes / 3600, 2) as temps_total_heures,
        ROUND((p.temps_total_secondes / 3600) * p.tarif_horaire, 2) as montant_total
      FROM projets p
      LEFT JOIN clients c ON p.client_id = c.id
      WHERE p.id = ?
    `;

    const result = await executeQuery<RowDataPacket[]>(query, [id]);
    return result.length > 0 ? (result[0] as Projet) : null;
  }

  // Mettre à jour un projet
  static async updateProjet(
    id: number,
    projet: Partial<Projet>
  ): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(projet).forEach(([key, value]) => {
      if (key !== "id" && value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return false;

    values.push(id);
    const query = `UPDATE projets SET ${fields.join(", ")} WHERE id = ?`;

    const result = await executeQuery<ResultSetHeader>(query, values);
    return result.affectedRows > 0;
  }

  // Mettre à jour le temps total d'un projet
  static async updateTempsTotal(projet_id: number): Promise<void> {
    const query = `
      UPDATE projets 
      SET temps_total_secondes = (
        SELECT COALESCE(SUM(duree_secondes), 0)
        FROM sessions_travail
        WHERE projet_id = ? AND statut = 'terminee'
      )
      WHERE id = ?
    `;

    await executeQuery(query, [projet_id, projet_id]);
  }

  // Supprimer un projet
  static async deleteProjet(id: number): Promise<boolean> {
    const query = "DELETE FROM projets WHERE id = ?";
    const result = await executeQuery<ResultSetHeader>(query, [id]);
    return result.affectedRows > 0;
  }

  // Obtenir les statistiques d'un projet
  static async getProjetStats(projet_id: number): Promise<{
    total_sessions: number;
    temps_total_secondes: number;
    temps_total_heures: number;
    montant_total: number;
    sessions_facturees: number;
    montant_facture: number;
  }> {
    const query = `
      SELECT 
        COUNT(*) as total_sessions,
        COALESCE(SUM(duree_secondes), 0) as temps_total_secondes,
        ROUND(COALESCE(SUM(duree_secondes), 0) / 3600, 2) as temps_total_heures,
        ROUND((COALESCE(SUM(duree_secondes), 0) / 3600) * p.tarif_horaire, 2) as montant_total,
        SUM(CASE WHEN s.facturee = 1 THEN 1 ELSE 0 END) as sessions_facturees,
        ROUND((COALESCE(SUM(CASE WHEN s.facturee = 1 THEN duree_secondes ELSE 0 END), 0) / 3600) * p.tarif_horaire, 2) as montant_facture
      FROM sessions_travail s
      JOIN projets p ON s.projet_id = p.id
      WHERE s.projet_id = ? AND s.statut = 'terminee'
      GROUP BY p.tarif_horaire
    `;

    const result = await executeQuery<RowDataPacket[]>(query, [projet_id]);

    if (result.length === 0) {
      return {
        total_sessions: 0,
        temps_total_secondes: 0,
        temps_total_heures: 0,
        montant_total: 0,
        sessions_facturees: 0,
        montant_facture: 0,
      };
    }

    return result[0] as any;
  }
}
