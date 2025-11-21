import { executeQuery } from "@/lib/database/mysql";
import { Article, ArticleFilters } from "@/types/database";

export class ArticleService {
  // Récupérer tous les articles avec filtres optionnels
  static async getArticles(filters: ArticleFilters = {}): Promise<Article[]> {
    let query = `
      SELECT * FROM articles 
      WHERE 1=1
    `;
    const params: any[] = [];

    if (filters.designation) {
      query += ` AND designation LIKE ?`;
      params.push(`%${filters.designation}%`);
    }

    if (filters.categorie) {
      query += ` AND categorie = ?`;
      params.push(filters.categorie);
    }

    if (filters.actif !== undefined) {
      query += ` AND actif = ?`;
      params.push(filters.actif);
    }

    query += ` ORDER BY designation`;

    return await executeQuery<Article>(query, params);
  }

  // Récupérer un article par ID
  static async getArticleById(id: number): Promise<Article | null> {
    const query = `SELECT * FROM articles WHERE id = ?`;
    const results = await executeQuery<Article>(query, [id]);
    return results.length > 0 ? results[0] : null;
  }

  // Créer un nouveau article
  static async createArticle(
    articleData: Omit<Article, "id" | "date_creation" | "date_modification">
  ): Promise<number> {
    const query = `
      INSERT INTO articles (
        designation, description, prix_unitaire, unite, taux_tva,
        code_article, stock_quantite, stock_minimum, categorie, actif
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      articleData.designation,
      articleData.description || null,
      articleData.prix_unitaire,
      articleData.unite || "unité",
      articleData.taux_tva,
      articleData.code_article || null,
      articleData.stock_quantite || 0,
      articleData.stock_minimum || 0,
      articleData.categorie || null,
      articleData.actif !== false,
    ];

    const result = (await executeQuery(query, params)) as any;
    return result.insertId;
  }

  // Mettre à jour un article
  static async updateArticle(
    id: number,
    articleData: Partial<Article>
  ): Promise<boolean> {
    const fields: string[] = [];
    const params: any[] = [];

    Object.entries(articleData).forEach(([key, value]) => {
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

    const query = `UPDATE articles SET ${fields.join(", ")} WHERE id = ?`;
    params.push(id.toString());

    const result = (await executeQuery(query, params)) as any;
    return result.affectedRows > 0;
  }

  // Supprimer un article (soft delete)
  static async deleteArticle(id: number): Promise<boolean> {
    const query = `UPDATE articles SET actif = FALSE WHERE id = ?`;
    const result = (await executeQuery(query, [id.toString()])) as any;
    return result.affectedRows > 0;
  }

  // Vérifier si un code article existe déjà
  static async codeArticleExists(
    codeArticle: string,
    excludeId?: number
  ): Promise<boolean> {
    let query = `SELECT COUNT(*) as count FROM articles WHERE code_article = ?`;
    const params = [codeArticle];

    if (excludeId) {
      query += ` AND id != ?`;
      params.push(excludeId.toString());
    }

    const result = await executeQuery<{ count: number }>(query, params);
    return result[0].count > 0;
  }

  // Rechercher des articles par terme
  static async searchArticles(searchTerm: string): Promise<Article[]> {
    const query = `
      SELECT * FROM articles 
      WHERE actif = TRUE 
      AND (
        designation LIKE ? OR 
        description LIKE ? OR 
        code_article LIKE ? OR
        categorie LIKE ?
      )
      ORDER BY designation
      LIMIT 20
    `;

    const searchPattern = `%${searchTerm}%`;
    const params = [searchPattern, searchPattern, searchPattern, searchPattern];

    return await executeQuery<Article>(query, params);
  }

  // Obtenir les catégories d'articles
  static async getCategories(): Promise<string[]> {
    const query = `
      SELECT DISTINCT categorie 
      FROM articles 
      WHERE categorie IS NOT NULL AND actif = TRUE
      ORDER BY categorie
    `;

    const results = await executeQuery<{ categorie: string }>(query);
    return results.map((r) => r.categorie);
  }

  // Mettre à jour le stock d'un article
  static async updateStock(
    id: number,
    nouvelleQuantite: number
  ): Promise<boolean> {
    const query = `UPDATE articles SET stock_quantite = ? WHERE id = ?`;
    const result = (await executeQuery(query, [
      nouvelleQuantite,
      id.toString(),
    ])) as any;
    return result.affectedRows > 0;
  }

  // Obtenir les articles en rupture de stock
  static async getArticlesRuptureStock(): Promise<Article[]> {
    const query = `
      SELECT * FROM articles 
      WHERE actif = TRUE 
      AND stock_quantite <= stock_minimum
      ORDER BY designation
    `;

    return await executeQuery<Article>(query);
  }

  // Obtenir les statistiques des articles
  static async getArticlesStats(): Promise<{
    total: number;
    actifs: number;
    rupture_stock: number;
    categories: number;
  }> {
    const queries = [
      "SELECT COUNT(*) as total FROM articles",
      "SELECT COUNT(*) as actifs FROM articles WHERE actif = TRUE",
      "SELECT COUNT(*) as rupture FROM articles WHERE actif = TRUE AND stock_quantite <= stock_minimum",
      "SELECT COUNT(DISTINCT categorie) as categories FROM articles WHERE categorie IS NOT NULL AND actif = TRUE",
    ];

    const [totalResult, actifsResult, ruptureResult, categoriesResult] =
      await Promise.all([
        executeQuery<{ total: number }>(queries[0]),
        executeQuery<{ actifs: number }>(queries[1]),
        executeQuery<{ rupture: number }>(queries[2]),
        executeQuery<{ categories: number }>(queries[3]),
      ]);

    return {
      total: totalResult[0].total,
      actifs: actifsResult[0].actifs,
      rupture_stock: ruptureResult[0].rupture,
      categories: categoriesResult[0].categories,
    };
  }
}
