// Test simple de l'API commandes
fetch("http://localhost:3001/api/commandes", {
  method: "GET",
})
  .then((response) => {
    console.log("GET Status:", response.status);
    return response.json();
  })
  .then((data) => {
    console.log("GET Response:", data);

    // Maintenant testons POST avec des données minimales
    return fetch("http://localhost:3001/api/commandes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        numero_commande: "TEST-001",
        client_id: 1,
        lignes: [
          {
            article_id: 1,
            designation: "Test",
            quantite: 1,
            prix_unitaire: 10,
            total_ligne: 10,
          },
        ],
      }),
    });
  })
  .then((response) => {
    console.log("POST Status:", response.status);
    return response.json();
  })
  .then((data) => {
    console.log("POST Response:", data);
  })
  .catch((error) => {
    console.error("Erreur:", error);
  });
