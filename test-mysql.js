const mysql = require("mysql2/promise");
require("dotenv").config({ path: ".env.local" });

async function testMySQLConnection() {
  console.log("🔍 Test de connexion MySQL...");
  console.log("Configuration:");
  console.log("- Host:", process.env.MYSQL_HOST || "localhost");
  console.log("- Port:", process.env.MYSQL_PORT || "3306");
  console.log("- Database:", process.env.MYSQL_DATABASE || "alufani_erp");
  console.log("- Username:", process.env.MYSQL_USERNAME || "root");
  console.log("- Password:", process.env.MYSQL_PASSWORD ? "***" : "vide");

  const config = {
    host: process.env.MYSQL_HOST || "localhost",
    port: parseInt(process.env.MYSQL_PORT || "3306"),
    database: process.env.MYSQL_DATABASE || "alufani_erp",
    user: process.env.MYSQL_USERNAME || "root",
    password: process.env.MYSQL_PASSWORD || "",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: "+00:00",
  };

  try {
    console.log("\n⏳ Tentative de connexion...");
    const connection = await mysql.createConnection(config);

    console.log("✅ Connexion établie!");

    // Test d'une requête simple
    const [rows] = await connection.execute("SELECT VERSION() as version");
    console.log("📊 Version MySQL:", rows[0].version);

    // Vérifier si la base de données existe
    const [databases] = await connection.execute("SHOW DATABASES");
    console.log("📋 Bases de données disponibles:");
    databases.forEach((db) => console.log(`  - ${db.Database}`));

    // Vérifier les tables de notre base
    try {
      await connection.execute(`USE ${config.database}`);
      const [tables] = await connection.execute("SHOW TABLES");
      console.log(`\n📋 Tables dans ${config.database}:`);
      tables.forEach((table) => console.log(`  - ${Object.values(table)[0]}`));
    } catch (dbError) {
      console.log(`❌ Base de données '${config.database}' non trouvée`);
    }

    await connection.end();
    console.log("\n🎉 Test terminé avec succès!");
  } catch (error) {
    console.log("\n❌ Erreur de connexion:");
    console.log("Code:", error.code);
    console.log("Message:", error.message);

    if (error.code === "ECONNREFUSED") {
      console.log("\n💡 Solutions possibles:");
      console.log("1. Démarrer MySQL/XAMPP/WAMP");
      console.log("2. Vérifier que MySQL écoute sur le port 3306");
      console.log("3. Vérifier la configuration du firewall");
    } else if (error.code === "ER_ACCESS_DENIED_ERROR") {
      console.log("\n💡 Problème d'authentification:");
      console.log("1. Vérifier le nom d'utilisateur et mot de passe");
      console.log("2. Accorder les privilèges à l'utilisateur");
    }
  }
}

testMySQLConnection();
