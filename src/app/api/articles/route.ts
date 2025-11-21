import { NextRequest, NextResponse } from "next/server";
import { ArticleService } from "@/lib/database/articleService";
import { testConnection } from "@/lib/database/mysql";

export async function GET(request: NextRequest) {
  try {
    const connected = await testConnection();
    if (!connected) {
      return NextResponse.json(
        { error: "Impossible de se connecter à la base de données MySQL" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const filters = {
      designation: searchParams.get("designation") || undefined,
      categorie: searchParams.get("categorie") || undefined,
      actif: searchParams.get("actif")
        ? searchParams.get("actif") === "true"
        : undefined,
    };

    const articles = await ArticleService.getArticles(filters);
    return NextResponse.json(articles);
  } catch (error) {
    console.error("Erreur lors de la récupération des articles:", error);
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

    const articleData = await request.json();

    // Validation des données requises
    if (!articleData.designation) {
      return NextResponse.json(
        { error: "La désignation de l'article est requise" },
        { status: 400 }
      );
    }

    if (articleData.prix_unitaire < 0) {
      return NextResponse.json(
        { error: "Le prix unitaire ne peut pas être négatif" },
        { status: 400 }
      );
    }

    // Vérifier si le code article existe déjà
    if (articleData.code_article) {
      const codeExists = await ArticleService.codeArticleExists(
        articleData.code_article
      );
      if (codeExists) {
        return NextResponse.json(
          { error: "Un article avec ce code existe déjà" },
          { status: 400 }
        );
      }
    }

    const articleId = await ArticleService.createArticle(articleData);
    const nouvelArticle = await ArticleService.getArticleById(articleId);

    return NextResponse.json(nouvelArticle, { status: 201 });
  } catch (error) {
    console.error("Erreur lors de la création de l'article:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
