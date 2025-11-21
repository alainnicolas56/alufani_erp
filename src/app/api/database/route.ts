import { NextResponse } from "next/server";
import {
  initializeDatabase,
  checkDatabaseStructure,
  getDatabaseStats,
} from "@/lib/database/init";

export async function GET() {
  try {
    const structure = await checkDatabaseStructure();
    const stats = await getDatabaseStats();

    return NextResponse.json({
      status: structure.exists ? "ready" : "needs_init",
      structure,
      stats,
    });
  } catch (error) {
    console.error(
      "Erreur lors de la vérification de la base de données:",
      error
    );
    return NextResponse.json(
      { error: "Erreur lors de la vérification de la base de données" },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    const success = await initializeDatabase();

    if (success) {
      const stats = await getDatabaseStats();
      return NextResponse.json({
        message: "Base de données initialisée avec succès",
        stats,
      });
    } else {
      return NextResponse.json(
        { error: "Échec de l'initialisation de la base de données" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Erreur lors de l'initialisation:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
