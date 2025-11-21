import { executeQuery } from "@/lib/database/mysql";
import { Client, ClientFilters } from "@/types/database";

export class ClientService {
  // Récupérer tous les clients avec filtres optionnels
  static async getClients(filters: ClientFilters = {}): Promise<Client[]> {
    let query = `
      SELECT * FROM clients 
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filters.nom) {
      query += ` AND (nom LIKE ? OR prenom LIKE ?)`;
      params.push(`%${filters.nom}%`, `%${filters.nom}%`);
    }

    if (filters.email) {
      query += ` AND email LIKE ?`;
      params.push(`%${filters.email}%`);
    }

    if (filters.ville) {
      query += ` AND ville LIKE ?`;
      params.push(`%${filters.ville}%`);
    }

    if (filters.actif !== undefined) {
      query += ` AND actif = ?`;
      params.push(filters.actif);
    }

    query += ` ORDER BY nom, prenom`;

    return await executeQuery<Client>(query, params);
  }

  // Récupérer un client par ID
  static async getClientById(id: number): Promise<Client | null> {
    const query = `SELECT * FROM clients WHERE id = ?`;
    const results = await executeQuery<Client>(query, [id]);
    return results.length > 0 ? results[0] : null;
  }

  // Créer un nouveau client
  static async createClient(
    clientData: Omit<Client, "id" | "date_creation" | "date_modification">
  ): Promise<number> {
    const query = `
      INSERT INTO clients (
        nom, prenom, email, telephone, adresse, ville, 
        code_postal, pays, numero_tva, actif
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      clientData.nom,
      clientData.prenom || null,
      clientData.email || null,
      clientData.telephone || null,
      clientData.adresse || null,
      clientData.ville || null,
      clientData.code_postal || null,
      clientData.pays || "France",
      clientData.numero_tva || null,
      clientData.actif !== false,
    ];

    const result = (await executeQuery(query, params)) as any;
    return result.insertId;
  }

  // Mettre à jour un client
  static async updateClient(
    id: number,
    clientData: Partial<Client>
  ): Promise<boolean> {
    const fields: string[] = [];
    const params: any[] = [];

    Object.entries(clientData).forEach(([key, value]) => {
      if (
        key !== "id" &&
        key !== "date_creation" &&
        key !== "date_modification"
      ) {
        fields.push(`${key} = ?`);
        params.push(value);
      }
    });

    if (fields.length === 0) return false;

    const query = `UPDATE clients SET ${fields.join(", ")} WHERE id = ?`;
    params.push(id);

    const result = (await executeQuery(query, params)) as any;
    return result.affectedRows > 0;
  }

  // Supprimer un client (soft delete)
  static async deleteClient(id: number): Promise<boolean> {
    const query = `UPDATE clients SET actif = FALSE WHERE id = ?`;
    const result = (await executeQuery(query, [id])) as any;
    return result.affectedRows > 0;
  }

  // Vérifier si un email existe déjà
  static async emailExists(
    email: string,
    excludeId?: number
  ): Promise<boolean> {
    let query = `SELECT COUNT(*) as count FROM clients WHERE email = ?`;
    const params = [email];

    if (excludeId) {
      query += ` AND id != ?`;
      params.push(excludeId.toString());
    }

    const result = await executeQuery<{ count: number }>(query, params);
    return result[0].count > 0;
  }

  // Rechercher des clients par terme
  static async searchClients(searchTerm: string): Promise<Client[]> {
    const query = `
      SELECT * FROM clients 
      WHERE actif = TRUE 
      AND (
        nom LIKE ? OR 
        prenom LIKE ? OR 
        email LIKE ? OR 
        telephone LIKE ?
      )
      ORDER BY nom, prenom
      LIMIT 20
    `;

    const searchPattern = `%${searchTerm}%`;
    const params = [searchPattern, searchPattern, searchPattern, searchPattern];

    return await executeQuery<Client>(query, params);
  }

  // Obtenir les statistiques des clients
  static async getClientsStats(): Promise<{
    total: number;
    actifs: number;
    nouveaux_ce_mois: number;
  }> {
    const queries = [
      "SELECT COUNT(*) as total FROM clients",
      "SELECT COUNT(*) as actifs FROM clients WHERE actif = TRUE",
      `SELECT COUNT(*) as nouveaux FROM clients 
       WHERE date_creation >= DATE_FORMAT(NOW(), '%Y-%m-01')`,
    ];

    const [totalResult, actifsResult, nouveauxResult] = await Promise.all([
      executeQuery<{ total: number }>(queries[0]),
      executeQuery<{ actifs: number }>(queries[1]),
      executeQuery<{ nouveaux: number }>(queries[2]),
    ]);

    return {
      total: totalResult[0].total,
      actifs: actifsResult[0].actifs,
      nouveaux_ce_mois: nouveauxResult[0].nouveaux,
    };
  }
}
