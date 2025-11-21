const mysql = require("mysql2/promise");
require("dotenv").config({ path: ".env.local" });

// Configuration de la connexion MySQL
const config = {
  host: process.env.MYSQL_HOST || "localhost",
  port: parseInt(process.env.MYSQL_PORT || "3306"),
  database: process.env.MYSQL_DATABASE || "alufani_erp",
  user: process.env.MYSQL_USERNAME || "root",
  password: process.env.MYSQL_PASSWORD || "",
  connectTimeout: 10000,
};

async function diagnosticMySQL() {
  console.log("🔍 Diagnostic de la connexion MySQL...\n");
  console.log("📋 Configuration utilisée:");
  console.log(`   Host: ${config.host}`);
  console.log(`   Port: ${config.port}`);
  console.log(`   Database: ${config.database}`);
  console.log(`   User: ${config.user}`);
  console.log(`   Password: ${config.password ? "***" : "(vide)"}\n`);

  let connection = null;

  try {
    // Test de connexion
    console.log("1. Test de connexion MySQL...");
    connection = await mysql.createConnection({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      connectTimeout: 10000,
    });

    console.log("✅ Connexion MySQL réussie !");

    // Test de la base de données
    console.log("\n2. Vérification des bases de données...");
    const [databases] = await connection.execute("SHOW DATABASES");
    console.log(
      "📋 Bases de données disponibles:",
      databases.map((d) => d.Database)
    );

    const hasDB = databases.some((d) => d.Database === "alufani_erp");
    if (!hasDB) {
      console.log('⚠️  Base de données "alufani_erp" non trouvée');
      console.log("💡 Créez-la avec: CREATE DATABASE alufani_erp;");

      // Proposer de créer la base de données
      console.log("\n🛠️  Création de la base de données...");
      await connection.execute(
        "CREATE DATABASE IF NOT EXISTS alufani_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
      );
      console.log('✅ Base de données "alufani_erp" créée');
    } else {
      console.log('✅ Base de données "alufani_erp" trouvée');
    }

    // Se connecter à la base de données
    await connection.changeUser({ database: "alufani_erp" });

    // Test des tables
    console.log("\n3. Vérification des tables...");
    const [tables] = await connection.execute("SHOW TABLES");

    if (tables.length === 0) {
      console.log("⚠️  Aucune table trouvée dans la base de données");
      console.log(
        "💡 Les tables doivent être créées. Utilisation du script database-setup.sql..."
      );

      // Lire et exécuter le script SQL
      const fs = require("fs");
      const path = require("path");
      const setupScript = fs.readFileSync(
        path.join(__dirname, "database-setup.sql"),
        "utf8"
      );

      console.log(
        "📄 Contenu du script SQL détecté, longueur:",
        setupScript.length,
        "caractères"
      );

      // Nettoyer le script et diviser les requêtes
      const cleanScript = setupScript
        .replace(/\/\*[\s\S]*?\*\//g, "") // Supprimer les commentaires /* */
        .replace(/--.*$/gm, "") // Supprimer les commentaires --
        .replace(/^\s*$/gm, "") // Supprimer les lignes vides
        .trim();

      const queries = cleanScript
        .split(";")
        .map((q) => q.trim())
        .filter((q) => {
          if (!q || q.length < 5) return false;
          if (q.toUpperCase().startsWith("USE ")) return false;
          if (q.toUpperCase().includes("CREATE DATABASE")) return false;
          return true;
        });

      console.log(`📋 ${queries.length} requêtes valides trouvées:`);
      queries.forEach((q, i) => {
        const preview = q.substring(0, 50).replace(/\s+/g, " ");
        console.log(`   ${i + 1}. ${preview}${q.length > 50 ? "..." : ""}`);
      });

      // Exécuter chaque requête individuellement
      for (let i = 0; i < queries.length; i++) {
        const query = queries[i];
        try {
          console.log(`\n⏳ Exécution requête ${i + 1}/${queries.length}...`);
          await connection.execute(query);
          console.log(`✅ Requête ${i + 1} réussie`);
        } catch (error) {
          console.log(`❌ Requête ${i + 1} échouée:`, error.message);
          console.log(`   Requête: ${query.substring(0, 100)}...`);
        }
      }

      // Revérifier les tables
      const [newTables] = await connection.execute("SHOW TABLES");
      console.log(
        "✅ Tables créées:",
        newTables.map((t) => Object.values(t)[0])
      );
    } else {
      console.log(
        "✅ Tables trouvées:",
        tables.map((t) => Object.values(t)[0])
      );
    }

    // Statistiques
    console.log("\n4. Statistiques des données...");
    for (const table of ["clients", "articles", "factures", "commandes"]) {
      try {
        const [count] = await connection.execute(
          `SELECT COUNT(*) as count FROM ${table}`
        );
        console.log(`   - ${table}: ${count[0].count} enregistrements`);
      } catch (e) {
        console.log(`   - ${table}: table non accessible`);
      }
    }

    console.log(
      "\n🎉 Diagnostic terminé ! Votre base de données MySQL est prête."
    );
  } catch (error) {
    console.log("❌ Erreur:", error.message);

    if (error.code === "ECONNREFUSED") {
      console.log(
        "\n💡 MySQL n'est pas démarré ou n'est pas installé. Solutions:"
      );
      console.log(
        "   1. Installer MySQL Server: https://dev.mysql.com/downloads/mysql/"
      );
      console.log("   2. Ou installer XAMPP: https://www.apachefriends.org/");
      console.log("   3. Ou installer WampServer: https://www.wampserver.com/");
      console.log("   4. Démarrer le service MySQL");
    } else if (error.code === "ER_ACCESS_DENIED_ERROR") {
      console.log("\n💡 Erreur d'authentification. Vérifiez:");
      console.log("   - Le nom d'utilisateur dans .env.local");
      console.log("   - Le mot de passe dans .env.local");
    } else if (error.code === "ENOTFOUND") {
      console.log(
        "\n💡 Hôte MySQL non trouvé. Vérifiez MYSQL_HOST dans .env.local"
      );
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

diagnosticMySQL().catch(console.error);
