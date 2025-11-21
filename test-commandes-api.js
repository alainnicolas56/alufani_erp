const http = require("http");

async function testCommandesAPI() {
  console.log("🧪 Test de l'API des commandes...\n");

  try {
    const response = await new Promise((resolve, reject) => {
      const req = http.get("http://localhost:3001/api/commandes", (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve({
              status: res.statusCode,
              data: JSON.parse(data),
            });
          } catch (e) {
            resolve({
              status: res.statusCode,
              data: data,
            });
          }
        });
      });
      req.on("error", reject);
      req.setTimeout(10000, () => reject(new Error("Timeout")));
    });

    console.log(`Status: ${response.status}`);
    if (Array.isArray(response.data)) {
      console.log(`✅ ${response.data.length} commandes trouvées`);
      response.data.forEach((commande, i) => {
        console.log(
          `  ${i + 1}. ${commande.numero_commande} - Statut: ${commande.statut}`
        );
      });
    } else if (response.data.error) {
      console.log("❌ Erreur API:", response.data.error);
    } else {
      console.log("📝 Réponse:", response.data);
    }
  } catch (error) {
    console.log("❌ Erreur de connexion:", error.message);
  }

  console.log("\n🔍 Test terminé");
}

testCommandesAPI();
