const http = require("http");

function testAPI(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3001,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (data) {
      const jsonData = JSON.stringify(data);
      options.headers["Content-Length"] = Buffer.byteLength(jsonData);
    }

    const req = http.request(options, (res) => {
      let responseData = "";

      res.on("data", (chunk) => {
        responseData += chunk;
      });

      res.on("end", () => {
        try {
          const parsed = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            data: parsed,
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: responseData,
          });
        }
      });
    });

    req.on("error", (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function runTests() {
  console.log("🧪 Test des API endpoints...\n");

  try {
    // Test GET /api/clients
    console.log("📋 GET /api/clients");
    const getResult = await testAPI("GET", "/api/clients");
    console.log(`Status: ${getResult.status}`);
    if (Array.isArray(getResult.data)) {
      console.log(`Clients trouvés: ${getResult.data.length}`);
      getResult.data.forEach((client, index) => {
        console.log(`  ${index + 1}. ${client.nom} (${client.email})`);
      });
    } else {
      console.log("Réponse:", getResult.data);
    }

    // Test POST /api/clients
    console.log("\n📝 POST /api/clients");
    const newClient = {
      nom: "Client Test API",
      email: "test-api@example.com",
      telephone: "+32 2 123 45 67",
      adresse: "123 Rue de Test",
      codePostal: "1000",
      ville: "Bruxelles",
      pays: "Belgique",
      numeroTva: "BE0123456789",
      actif: true,
    };

    const postResult = await testAPI("POST", "/api/clients", newClient);
    console.log(`Status: ${postResult.status}`);
    console.log("Réponse:", postResult.data);

    // Retest GET pour voir si le client a été ajouté
    console.log("\n🔄 GET /api/clients (après ajout)");
    const getResult2 = await testAPI("GET", "/api/clients");
    console.log(`Status: ${getResult2.status}`);
    if (Array.isArray(getResult2.data)) {
      console.log(`Clients trouvés: ${getResult2.data.length}`);
      const testClient = getResult2.data.find(
        (c) => c.email === "test-api@example.com"
      );
      if (testClient) {
        console.log("✅ Client test trouvé dans la base!");
      } else {
        console.log("❌ Client test non trouvé");
      }
    }
  } catch (error) {
    console.error("❌ Erreur:", error.message);
  }
}

runTests();
