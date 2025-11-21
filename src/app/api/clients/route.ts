import { NextRequest, NextResponse } from "next/server";
import { ClientService } from "@/lib/database/clientService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(request: NextRequest) {
  try {
    // Tester la connexion à la base de données
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const filters = {
      nom: searchParams.get("nom") || undefined,
      email: searchParams.get("email") || undefined,
      ville: searchParams.get("ville") || undefined,
      actif: searchParams.get("actif")
        ? searchParams.get("actif") === "true"
        : undefined,
    };

    const clients = await ClientService.getClients(filters);
    return NextResponse.json(clients);
  } catch (error) {
    console.error("Erreur lors de la récupération des clients:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const clientData = await request.json();

    // Validation des données requises
    if (!clientData.nom) {
      return NextResponse.json(
        { error: "Le nom du client est requis" },
        { status: 400 }
      );
    }

    // Vérifier si l'email existe déjà
    if (clientData.email) {
      const emailExists = await ClientService.emailExists(clientData.email);
      if (emailExists) {
        return NextResponse.json(
          { error: "Un client avec cet email existe déjà" },
          { status: 400 }
        );
      }
    }

    const clientId = await ClientService.createClient(clientData);
    const nouveauClient = await ClientService.getClientById(clientId);

    return NextResponse.json(nouveauClient, { status: 201 });
  } catch (error) {
    console.error("Erreur lors de la création du client:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
