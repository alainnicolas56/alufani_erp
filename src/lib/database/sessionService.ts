import { executeQuery } from "./mysql";
import { RowDataPacket, ResultSetHeader } from "mysql2";
import { ProjetService } from "./projetService";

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
  client_nom?: string;
  tarif_horaire?: number;
  tache_nom?: string;
  duree_heures?: number;
  montant?: number;
  duree_pauses_secondes?: number;
  duree_reelle_secondes?: number;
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

export class SessionService {
  // Démarrer une nouvelle session
  static async startSession(session: {
    projet_id: number;
    tache_id?: number;
    description?: string;
  }): Promise<number> {
    const query = `
      INSERT INTO sessions_travail (
        projet_id, tache_id, date_debut, statut, description
      ) VALUES (?, ?, NOW(), 'en_cours', ?)
    `;

    const values = [
      session.projet_id,
      session.tache_id || null,
      session.description || null,
    ];

    const result = await executeQuery<ResultSetHeader>(query, values);
    return result.insertId;
  }

  // Mettre en pause une session
  static async pauseSession(
    session_id: number,
    raison?: string
  ): Promise<number> {
    // Vérifier que la session est bien en cours
    const checkQuery = "SELECT statut FROM sessions_travail WHERE id = ?";
    const sessionCheck = await executeQuery<RowDataPacket[]>(checkQuery, [
      session_id,
    ]);

    if (sessionCheck.length === 0) {
      throw new Error("Session introuvable");
    }

    if (sessionCheck[0].statut !== "en_cours") {
      throw new Error("La session n'est pas en cours");
    }

    // Créer une pause
    const pauseQuery = `
      INSERT INTO pauses_session (session_id, date_debut_pause, raison)
      VALUES (?, NOW(), ?)
    `;
    const pauseResult = await executeQuery<ResultSetHeader>(pauseQuery, [
      session_id,
      raison || null,
    ]);

    // Mettre à jour le statut de la session
    const updateQuery = "UPDATE sessions_travail SET statut = ? WHERE id = ?";
    await executeQuery(updateQuery, ["en_pause", session_id]);

    return pauseResult.insertId;
  }

  // Reprendre une session en pause
  static async resumeSession(session_id: number): Promise<void> {
    // Vérifier que la session est bien en pause
    const checkQuery = "SELECT statut FROM sessions_travail WHERE id = ?";
    const sessionCheck = await executeQuery<RowDataPacket[]>(checkQuery, [
      session_id,
    ]);

    if (sessionCheck.length === 0) {
      throw new Error("Session introuvable");
    }

    if (sessionCheck[0].statut !== "en_pause") {
      throw new Error("La session n'est pas en pause");
    }

    // Terminer la pause en cours
    const pauseQuery = `
      UPDATE pauses_session 
      SET date_fin_pause = NOW()
      WHERE session_id = ? AND date_fin_pause IS NULL
    `;
    await executeQuery(pauseQuery, [session_id]);

    // Reprendre la session
    const updateQuery = "UPDATE sessions_travail SET statut = ? WHERE id = ?";
    await executeQuery(updateQuery, ["en_cours", session_id]);
  }

  // Terminer une session
  static async stopSession(session_id: number, notes?: string): Promise<void> {
    // Terminer les pauses en cours (si oubliées)
    const pauseQuery = `
      UPDATE pauses_session 
      SET date_fin_pause = NOW()
      WHERE session_id = ? AND date_fin_pause IS NULL
    `;
    await executeQuery(pauseQuery, [session_id]);

    // Terminer la session
    const updateQuery = `
      UPDATE sessions_travail 
      SET date_fin = NOW(), statut = 'terminee', notes = ?
      WHERE id = ?
    `;
    await executeQuery(updateQuery, [notes || null, session_id]);

    // Récupérer le projet_id pour mettre à jour le temps total
    const session = await this.getSessionById(session_id);
    if (session) {
      await ProjetService.updateTempsTotal(session.projet_id);
    }
  }

  // Obtenir la session en cours pour un projet
  static async getActiveSession(
    projet_id: number
  ): Promise<SessionTravail | null> {
    const query = `
      SELECT 
        s.*,
        p.nom as projet_nom,
        p.tarif_horaire,
        c.nom as client_nom,
        t.nom as tache_nom,
        TIMESTAMPDIFF(SECOND, s.date_debut, NOW()) as duree_secondes,
        COALESCE(SUM(ps.duree_secondes), 0) as duree_pauses_secondes
      FROM sessions_travail s
      LEFT JOIN projets p ON s.projet_id = p.id
      LEFT JOIN clients c ON p.client_id = c.id
      LEFT JOIN taches t ON s.tache_id = t.id
      LEFT JOIN pauses_session ps ON s.id = ps.session_id
      WHERE s.projet_id = ? AND s.statut IN ('en_cours', 'en_pause')
      GROUP BY s.id
      ORDER BY s.date_debut DESC
      LIMIT 1
    `;

    const result = await executeQuery<RowDataPacket[]>(query, [projet_id]);

    if (result.length === 0) return null;

    const session = result[0] as SessionTravail;
    session.duree_reelle_secondes =
      (session.duree_secondes || 0) - (session.duree_pauses_secondes || 0);
    session.duree_heures = Number(
      ((session.duree_reelle_secondes || 0) / 3600).toFixed(2)
    );
    session.montant = Number(
      ((session.duree_heures || 0) * (session.tarif_horaire || 0)).toFixed(2)
    );

    return session;
  }

  // Obtenir une session par ID
  static async getSessionById(id: number): Promise<SessionTravail | null> {
    const query = `
      SELECT 
        s.*,
        p.nom as projet_nom,
        p.tarif_horaire,
        c.nom as client_nom,
        t.nom as tache_nom,
        ROUND(s.duree_secondes / 3600, 2) as duree_heures,
        ROUND((s.duree_secondes / 3600) * p.tarif_horaire, 2) as montant,
        COALESCE(SUM(ps.duree_secondes), 0) as duree_pauses_secondes
      FROM sessions_travail s
      LEFT JOIN projets p ON s.projet_id = p.id
      LEFT JOIN clients c ON p.client_id = c.id
      LEFT JOIN taches t ON s.tache_id = t.id
      LEFT JOIN pauses_session ps ON s.id = ps.session_id
      WHERE s.id = ?
      GROUP BY s.id
    `;

    const result = await executeQuery<RowDataPacket[]>(query, [id]);

    if (result.length === 0) return null;

    const session = result[0] as SessionTravail;
    session.duree_reelle_secondes =
      (session.duree_secondes || 0) - (session.duree_pauses_secondes || 0);

    return session;
  }

  // Obtenir toutes les sessions d'un projet
  static async getSessions(filters?: {
    projet_id?: number;
    facturee?: boolean;
    date_debut?: string;
    date_fin?: string;
  }): Promise<SessionTravail[]> {
    let query = `
      SELECT 
        s.*,
        p.nom as projet_nom,
        p.tarif_horaire,
        c.nom as client_nom,
        t.nom as tache_nom,
        ROUND(s.duree_secondes / 3600, 2) as duree_heures,
        ROUND((s.duree_secondes / 3600) * p.tarif_horaire, 2) as montant,
        COALESCE(SUM(ps.duree_secondes), 0) as duree_pauses_secondes
      FROM sessions_travail s
      LEFT JOIN projets p ON s.projet_id = p.id
      LEFT JOIN clients c ON p.client_id = c.id
      LEFT JOIN taches t ON s.tache_id = t.id
      LEFT JOIN pauses_session ps ON s.id = ps.session_id
      WHERE 1=1
    `;

    const values: any[] = [];

    if (filters?.projet_id) {
      query += " AND s.projet_id = ?";
      values.push(filters.projet_id);
    }

    if (filters?.facturee !== undefined) {
      query += " AND s.facturee = ?";
      values.push(filters.facturee);
    }

    if (filters?.date_debut) {
      query += " AND DATE(s.date_debut) >= ?";
      values.push(filters.date_debut);
    }

    if (filters?.date_fin) {
      query += " AND DATE(s.date_debut) <= ?";
      values.push(filters.date_fin);
    }

    query += " GROUP BY s.id ORDER BY s.date_debut DESC";

    const result = await executeQuery<RowDataPacket[]>(query, values);

    return (result as SessionTravail[]).map((session) => {
      session.duree_reelle_secondes =
        (session.duree_secondes || 0) - (session.duree_pauses_secondes || 0);
      return session;
    });
  }

  // Marquer des sessions comme facturées
  static async markSessionsAsBilled(
    session_ids: number[],
    facture_id: number
  ): Promise<void> {
    const placeholders = session_ids.map(() => "?").join(",");
    const query = `
      UPDATE sessions_travail 
      SET facturee = 1, facture_id = ?
      WHERE id IN (${placeholders})
    `;

    await executeQuery(query, [facture_id, ...session_ids]);
  }

  // Obtenir les pauses d'une session
  static async getPauses(session_id: number): Promise<PauseSession[]> {
    const query = `
      SELECT * FROM pauses_session
      WHERE session_id = ?
      ORDER BY date_debut_pause DESC
    `;

    const result = await executeQuery<RowDataPacket[]>(query, [session_id]);
    return result as PauseSession[];
  }

  // Supprimer une session
  static async deleteSession(id: number): Promise<boolean> {
    const query = "DELETE FROM sessions_travail WHERE id = ?";
    const result = await executeQuery<ResultSetHeader>(query, [id]);
    return result.affectedRows > 0;
  }
}
