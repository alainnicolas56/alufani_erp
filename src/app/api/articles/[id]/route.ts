import { NextRequest, NextResponse } from "next/server";
import { ArticleService } from "@/lib/database/articleService";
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

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID article invalide" },
        { status: 400 }
      );
    }

    const article = await ArticleService.getArticleById(id);

    if (!article) {
      return NextResponse.json(
        { error: "Article non trouvé" },
        { status: 404 }
      );
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'article:", error);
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

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID article invalide" },
        { status: 400 }
      );
    }

    const updateData = await request.json();

    // Validation des données
    if (
      updateData.prix_unitaire !== undefined &&
      updateData.prix_unitaire < 0
    ) {
      return NextResponse.json(
        { error: "Le prix unitaire ne peut pas être négatif" },
        { status: 400 }
      );
    }

    const articleMisAJour = await ArticleService.updateArticle(id, updateData);

    if (!articleMisAJour) {
      return NextResponse.json(
        { error: "Article non trouvé" },
        { status: 404 }
      );
    }

    return NextResponse.json(articleMisAJour);
  } catch (error) {
    console.error("Erreur lors de la modification de l'article:", error);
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

    const id = parseInt(params.id);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID article invalide" },
        { status: 400 }
      );
    }

    const success = await ArticleService.deleteArticle(id);

    if (!success) {
      return NextResponse.json(
        { error: "Article non trouvé ou impossible à supprimer" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Article supprimé avec succès" });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'article:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
