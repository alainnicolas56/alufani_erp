const mysql = require("mysql2/promise");
require("dotenv").config({ path: ".env.local" });

async function checkCommandesTable() {
  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST || "localhost",
    port: parseInt(process.env.MYSQL_PORT || "3306"),
    database: process.env.MYSQL_DATABASE || "alufani_erp",
    user: process.env.MYSQL_USERNAME || "root",
    password: process.env.MYSQL_PASSWORD || "",
  });

  console.log("📋 Structure de la table commandes:");
  const [columns] = await connection.execute("DESCRIBE commandes");
  columns.forEach((col) => {
    console.log(
      `  ${col.Field} - ${col.Type} ${
        col.Null === "NO" ? "(Required)" : "(Optional)"
      }`
    );
  });

  console.log("\n📋 Structure de la table lignes_commande:");
  const [lignesColumns] = await connection.execute("DESCRIBE lignes_commande");
  lignesColumns.forEach((col) => {
    console.log(
      `  ${col.Field} - ${col.Type} ${
        col.Null === "NO" ? "(Required)" : "(Optional)"
      }`
    );
  });

  await connection.end();
}

checkCommandesTable().catch(console.error);
