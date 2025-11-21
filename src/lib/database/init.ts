import { executeQuery, testConnection, closePool } from "./mysql";
import fs from "fs";
import path from "path";

export async function initializeDatabase(): Promise<boolean> {
  try {
    console.log("🔄 Initialisation de la base de données MySQL...");

    // Tester la connexion
    const connected = await testConnection();
    if (!connected) {
      console.error("❌ Impossible de se connecter à MySQL");
      return false;
    }

    // Lire le script SQL
    const schemaPath = path.join(
      process.cwd(),
      "src",
      "lib",
      "database",
      "schema.sql"
    );

    if (!fs.existsSync(schemaPath)) {
      console.error("❌ Fichier schema.sql non trouvé");
      return false;
    }

    const sqlScript = fs.readFileSync(schemaPath, "utf8");

    // Diviser le script en requêtes individuelles
    const queries = sqlScript
      .split(";")
      .map((query) => query.trim())
      .filter((query) => query.length > 0 && !query.startsWith("--"));

    console.log(`📋 Exécution de ${queries.length} requêtes...`);

    // Exécuter chaque requête
    for (let i = 0; i < queries.length; i++) {
      const query = queries[i];
      try {
        await executeQuery(query);
        console.log(`✅ Requête ${i + 1}/${queries.length} exécutée`);
      } catch (error) {
        console.warn(`⚠️ Requête ${i + 1} échouée (peut être normale):`, error);
      }
    }

    console.log("✅ Base de données initialisée avec succès !");
    return true;
  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation:", error);
    return false;
  } finally {
    await closePool();
  }
}

// Fonction pour vérifier si les tables existent
export async function checkDatabaseStructure(): Promise<{
  exists: boolean;
  tables: string[];
  missing: string[];
}> {
  try {
    const requiredTables = [
      "clients",
      "articles",
      "factures",
      "lignes_facture",
      "devis",
      "lignes_devis",
      "paiements",
    ];

    const result = await executeQuery<{ table_name: string }>(
      `SELECT table_name 
       FROM information_schema.tables 
       WHERE table_schema = DATABASE()`
    );

    const existingTables = result.map((row) => row.table_name);
    const missingTables = requiredTables.filter(
      (table) => !existingTables.includes(table)
    );

    return {
      exists: missingTables.length === 0,
      tables: existingTables,
      missing: missingTables,
    };
  } catch (error) {
    console.error("Erreur lors de la vérification de la structure:", error);
    return {
      exists: false,
      tables: [],
      missing: [],
    };
  }
}

// Fonction pour obtenir des statistiques sur la base de données
export async function getDatabaseStats(): Promise<{
  clients: number;
  articles: number;
  factures: number;
  version: string;
}> {
  try {
    const [clientsResult, articlesResult, facturesResult, versionResult] =
      await Promise.all([
        executeQuery<{ count: number }>(
          "SELECT COUNT(*) as count FROM clients"
        ),
        executeQuery<{ count: number }>(
          "SELECT COUNT(*) as count FROM articles"
        ),
        executeQuery<{ count: number }>(
          "SELECT COUNT(*) as count FROM factures"
        ),
        executeQuery<{ version: string }>("SELECT VERSION() as version"),
      ]);

    return {
      clients: clientsResult[0]?.count || 0,
      articles: articlesResult[0]?.count || 0,
      factures: facturesResult[0]?.count || 0,
      version: versionResult[0]?.version || "Inconnue",
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des statistiques:", error);
    return {
      clients: 0,
      articles: 0,
      factures: 0,
      version: "Erreur",
    };
  }
}
