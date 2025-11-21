const http = require("http");

async function testAPI() {
  console.log("🧪 Test des API endpoints pour la commande...\n");

  // Test clients
  console.log("📋 Test GET /api/clients");
  try {
    const clientsResponse = await new Promise((resolve, reject) => {
      const req = http.get("http://localhost:3001/api/clients", (res) => {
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
      req.setTimeout(5000, () => reject(new Error("Timeout")));
    });

    console.log(`Status: ${clientsResponse.status}`);
    if (Array.isArray(clientsResponse.data)) {
      console.log(`✅ ${clientsResponse.data.length} clients trouvés`);
      clientsResponse.data.forEach((client, i) => {
        console.log(
          `  ${i + 1}. ${client.nom} - ${client.email || "pas d'email"}`
        );
      });
    } else {
      console.log("❌ Réponse inattendue:", clientsResponse.data);
    }
  } catch (error) {
    console.log("❌ Erreur clients:", error.message);
  }

  console.log("\n📦 Test GET /api/articles");
  try {
    const articlesResponse = await new Promise((resolve, reject) => {
      const req = http.get("http://localhost:3001/api/articles", (res) => {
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
      req.setTimeout(5000, () => reject(new Error("Timeout")));
    });

    console.log(`Status: ${articlesResponse.status}`);
    if (Array.isArray(articlesResponse.data)) {
      console.log(`✅ ${articlesResponse.data.length} articles trouvés`);
      articlesResponse.data.forEach((article, i) => {
        console.log(
          `  ${i + 1}. ${article.designation} - ${article.prix_unitaire}€`
        );
      });
    } else {
      console.log("❌ Réponse inattendue:", articlesResponse.data);
    }
  } catch (error) {
    console.log("❌ Erreur articles:", error.message);
  }

  console.log("\n🔍 Test terminé");
}

testAPI();
