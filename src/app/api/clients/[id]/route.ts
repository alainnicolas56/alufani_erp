import { NextRequest, NextResponse } from "next/server";
import { ClientService } from "@/lib/database/clientService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const clientId = parseInt(params.id);
    if (isNaN(clientId)) {
      return NextResponse.json(
        { error: "ID client invalide" },
        { status: 400 }
      );
    }

    const client = await ClientService.getClientById(clientId);
    if (!client) {
      return NextResponse.json({ error: "Client non trouvé" }, { status: 404 });
    }

    return NextResponse.json(client);
  } catch (error) {
    console.error("Erreur lors de la récupération du client:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const clientId = parseInt(params.id);
    if (isNaN(clientId)) {
      return NextResponse.json(
        { error: "ID client invalide" },
        { status: 400 }
      );
    }

    const clientData = await request.json();

    // Vérifier si l'email existe déjà (excluant le client actuel)
    if (clientData.email) {
      const emailExists = await ClientService.emailExists(
        clientData.email,
        clientId
      );
      if (emailExists) {
        return NextResponse.json(
          { error: "Un autre client avec cet email existe déjà" },
          { status: 400 }
        );
      }
    }

    const success = await ClientService.updateClient(clientId, clientData);
    if (!success) {
      return NextResponse.json(
        { error: "Client non trouvé ou aucune modification effectuée" },
        { status: 404 }
      );
    }

    const clientMisAJour = await ClientService.getClientById(clientId);
    return NextResponse.json(clientMisAJour);
  } catch (error) {
    console.error("Erreur lors de la mise à jour du client:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const clientId = parseInt(params.id);
    if (isNaN(clientId)) {
      return NextResponse.json(
        { error: "ID client invalide" },
        { status: 400 }
      );
    }

    const success = await ClientService.deleteClient(clientId);
    if (!success) {
      return NextResponse.json({ error: "Client non trouvé" }, { status: 404 });
    }

    return NextResponse.json({ message: "Client supprimé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression du client:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
