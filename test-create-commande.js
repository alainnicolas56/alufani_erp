const http = require("http");

async function testCreateCommande() {
  console.log("🧪 Test de création d'une commande...\n");

  const testCommande = {
    numero_commande: "TEST-2025-001",
    client_id: 1,
    date_commande: "2025-08-22",
    date_livraison_prevue: null,
    statut: "brouillon",
    notes: "Test de création",
    adresse_livraison: "123 Rue Test",
    code_postal_livraison: "1000",
    ville_livraison: "Bruxelles",
    pays_livraison: "Belgique",
    transporteur: "bpost",
    lignes: [
      {
        article_id: 1,
        designation: "Produit test",
        quantite: 1,
        prix_unitaire: 10.0,
        total_ligne: 10.0,
      },
    ],
  };

  try {
    const response = await new Promise((resolve, reject) => {
      const postData = JSON.stringify(testCommande);

      const options = {
        hostname: "localhost",
        port: 3001,
        path: "/api/commandes",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(postData),
        },
      };

      const req = http.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve({
              status: res.statusCode,
              statusText: res.statusMessage,
              data: JSON.parse(data),
            });
          } catch (e) {
            resolve({
              status: res.statusCode,
              statusText: res.statusMessage,
              data: data,
            });
          }
        });
      });

      req.on("error", reject);
      req.setTimeout(10000, () => reject(new Error("Timeout")));

      req.write(postData);
      req.end();
    });

    console.log(`Status: ${response.status} ${response.statusText}`);
    console.log("Réponse:", response.data);

    if (response.status === 201) {
      console.log("✅ Commande créée avec succès!");
    } else {
      console.log(
        "❌ Erreur lors de la création:",
        response.data.error || "Erreur inconnue"
      );
    }
  } catch (error) {
    console.log("❌ Erreur de connexion:", error.message);
  }

  console.log("\n🔍 Test terminé");
}

testCreateCommande();
