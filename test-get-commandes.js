const http = require("http");

console.log("🧪 Test simple de l'API commandes...\n");

// Test GET d'abord
const req = http.get("http://localhost:3001/api/commandes", (res) => {
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    console.log(`GET /api/commandes - Status: ${res.statusCode}`);
    try {
      const parsed = JSON.parse(data);
      console.log(
        `Réponse GET: ${
          Array.isArray(parsed)
            ? parsed.length + " commandes"
            : JSON.stringify(parsed)
        }`
      );
    } catch (e) {
      console.log("Réponse GET (texte):", data);
    }
    console.log("\n✅ Test GET terminé");
  });
});

req.on("error", (error) => {
  console.log("❌ Erreur GET:", error.message);
});

req.setTimeout(5000, () => {
  console.log("❌ Timeout GET");
});
