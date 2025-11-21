"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Package,
  AlertTriangle,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  Filter,
  Tag,
  Euro,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Article } from "@/types/database";

// Données simulées des produits
const produitsData = [
  {
    id: 1,
    nom: "Ordinateur portable Pro",
    reference: "ORD-001",
    categorie: "Électronique",
    prix: 1299.99,
    stock: 25,
    stockMin: 10,
    vendus: 89,
    statut: "Actif",
    image: "/images/laptop.jpg",
  },
  {
    id: 2,
    nom: "Chaise de bureau ergonomique",
    reference: "CHR-002",
    categorie: "Mobilier",
    prix: 299.99,
    stock: 8,
    stockMin: 15,
    vendus: 156,
    statut: "Actif",
    image: "/images/chair.jpg",
  },
  {
    id: 3,
    nom: "Smartphone Ultra",
    reference: "TEL-003",
    categorie: "Électronique",
    prix: 899.99,
    stock: 42,
    stockMin: 20,
    vendus: 234,
    statut: "Actif",
    image: "/images/phone.jpg",
  },
  {
    id: 4,
    nom: "Table de réunion",
    reference: "TAB-004",
    categorie: "Mobilier",
    prix: 599.99,
    stock: 3,
    stockMin: 5,
    vendus: 67,
    statut: "Stock faible",
    image: "/images/table.jpg",
  },
  {
    id: 5,
    nom: "Casque audio sans fil",
    reference: "CAS-005",
    categorie: "Électronique",
    prix: 199.99,
    stock: 0,
    stockMin: 10,
    vendus: 445,
    statut: "Rupture",
    image: "/images/headphones.jpg",
  },
];

const categories = [
  "Toutes",
  "Électronique",
  "Mobilier",
  "Vêtements",
  "Sports",
  "Livres",
];

export default function ProduitsOverview() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Toutes");
  const [filterStatus, setFilterStatus] = useState("Tous");
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);
  const [isTemporaryMode, setIsTemporaryMode] = useState(false);

  const rafraichirDonnees = async () => {
    await chargerArticles();
  };

  // Charger les articles depuis l'API
  useEffect(() => {
    chargerArticles();
  }, []);

  const chargerArticles = async () => {
    try {
      setIsLoading(true);
      console.log("Tentative de chargement des articles depuis l'API...");

      const response = await fetch("/api/articles");
      console.log("Réponse API:", response.status, response.statusText);

      if (response.ok) {
        const articlesData = await response.json();
        console.log("Articles chargés depuis l'API:", articlesData.length);
        setArticles(articlesData);
        setIsTemporaryMode(false);
        toast.success(
          `${articlesData.length} articles chargés depuis la base de données`
        );
      } else {
        // Si l'API échoue, utiliser les données simulées
        console.warn("API indisponible, utilisation des données simulées");
        setArticles(
          produitsData.map((produit) => ({
            id: produit.id,
            designation: produit.nom,
            code_article: produit.reference,
            categorie: produit.categorie,
            prix_unitaire: produit.prix,
            stock_quantite: produit.stock,
            stock_minimum: produit.stockMin,
            unite: "unité",
            taux_tva: 21, // TVA belge standard
            actif: produit.statut === "Actif",
            date_creation: new Date(),
            date_modification: new Date(),
          }))
        );
        setIsTemporaryMode(true);
        toast.warning(
          "Mode démonstration - connexion à la base de données indisponible"
        );
      }
    } catch (error) {
      console.error("Erreur:", error);
      // Utiliser les données simulées en cas d'erreur
      setArticles(
        produitsData.map((produit) => ({
          id: produit.id,
          designation: produit.nom,
          code_article: produit.reference,
          categorie: produit.categorie,
          prix_unitaire: produit.prix,
          stock_quantite: produit.stock,
          stock_minimum: produit.stockMin,
          unite: "unité",
          taux_tva: 21, // TVA belge standard
          actif: produit.statut === "Actif",
          date_creation: new Date(),
          date_modification: new Date(),
        }))
      );
      setIsTemporaryMode(true);
      toast.error(
        "Impossible de charger les articles, données simulées chargées"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const voirDetailArticle = (article: Article) => {
    console.log("Voir détails de l'article:", article);

    if (!article || !article.id) {
      toast.error("Erreur: Article non trouvé");
      return;
    }

    // Rediriger vers la page de détail
    router.push(`/dashboard/produits/${article.id}`);
  };

  const modifierArticle = (article: Article) => {
    console.log("Modifier l'article:", article);

    if (!article || !article.id) {
      toast.error("Erreur: Article non trouvé");
      return;
    }

    // Rediriger vers la page d'édition
    router.push(`/dashboard/produits/${article.id}/edit`);
  };

  const confirmerSuppression = async () => {
    if (!articleToDelete) return;

    try {
      const response = await fetch(`/api/articles/${articleToDelete.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success(
          `Article ${articleToDelete.designation} supprimé avec succès`
        );
        await chargerArticles(); // Recharger la liste
        setArticleToDelete(null);
      } else {
        toast.error("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  const getStatutStock = (article: Article) => {
    if (article.stock_quantite === 0) return "Rupture";
    if ((article.stock_quantite ?? 0) <= (article.stock_minimum ?? 0))
      return "Stock faible";
    return "En stock";
  };

  const getCategories = () => {
    const cats = [
      "Toutes",
      ...new Set(articles.map((a) => a.categorie).filter(Boolean)),
    ];
    return cats;
  };

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (article.description &&
        article.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (article.code_article &&
        article.code_article.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      filterCategory === "Toutes" || article.categorie === filterCategory;

    const articleStatus = getStatutStock(article);
    const matchesStatus =
      filterStatus === "Tous" || articleStatus === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalArticles = articles.length;
  const articlesActifs = articles.filter((a) => a.actif).length;
  const articlesRupture = articles.filter((a) => a.stock_quantite === 0).length;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="h-6 w-6 animate-spin mr-2" />
          <span>Chargement des articles...</span>
        </div>
      </div>
    );
  }

  const articlesStockFaible = articles.filter(
    (a) => getStatutStock(a) === "Stock faible"
  ).length;
  const articlesEnRupture = articles.filter(
    (a) => getStatutStock(a) === "Rupture"
  ).length;
  const valeurStock = articles.reduce(
    (sum, article) =>
      sum + (article.prix_unitaire || 0) * (article.stock_quantite || 0),
    0
  );

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case "Actif":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "Stock faible":
        return "bg-yellow-500 hover:bg-yellow-600 text-white";
      case "Rupture":
        return "bg-red-500 hover:bg-red-600 text-white";
      default:
        return "bg-gray-500 hover:bg-gray-600 text-white";
    }
  };

  return (
    <div className="space-y-8">
      {/* Indicateur mode démonstration */}
      {isTemporaryMode && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-amber-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800 dark:text-amber-200">
                Mode démonstration
              </h3>
              <div className="mt-2 text-sm text-amber-700 dark:text-amber-300">
                <p>
                  Connexion à la base de données indisponible. Les données
                  affichées sont simulées.
                  <button
                    onClick={rafraichirDonnees}
                    className="ml-2 underline hover:no-underline"
                  >
                    Réessayer la connexion
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Gestion des produits
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Gérez votre catalogue produits et suivez les stocks
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={rafraichirDonnees}
            disabled={isLoading}
            className="border-orange-200 hover:bg-orange-50 dark:border-orange-800 dark:hover:bg-orange-950/20"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>

          <Button
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg"
            asChild
          >
            <Link href="/dashboard/produits/nouveau">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau produit
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Total produits
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {totalArticles}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Produits actifs
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {articlesActifs}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Stock faible
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {articlesStockFaible}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Ruptures
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {articlesEnRupture}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Valeur stock
                </p>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {valeurStock.toFixed(2)} €
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <Euro className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertes */}
      {(articlesStockFaible > 0 || articlesEnRupture > 0) && (
        <Card className="border-red-200 dark:border-red-800 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
          <CardHeader>
            <CardTitle className="text-red-800 dark:text-red-200 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alertes stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {articlesStockFaible > 0 && (
                <p className="text-red-700 dark:text-red-300">
                  ⚠️ {articlesStockFaible} produit(s) avec un stock faible
                </p>
              )}
              {articlesEnRupture > 0 && (
                <p className="text-red-800 dark:text-red-200 font-semibold">
                  🚨 {articlesEnRupture} produit(s) en rupture de stock
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filtres et recherche */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Catalogue produits
          </CardTitle>
          <CardDescription className="text-orange-600 dark:text-orange-400">
            Recherchez et filtrez vos produits
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Barre de recherche et filtres */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par nom, référence ou catégorie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-orange-200 dark:border-orange-800 focus:border-orange-500"
              />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
                >
                  <Tag className="h-4 w-4 mr-2" />
                  Catégorie: {filterCategory}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                <DropdownMenuLabel>Filtrer par catégorie</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map((category) => (
                  <DropdownMenuItem
                    key={category}
                    onClick={() => setFilterCategory(category)}
                  >
                    {category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Statut: {filterStatus}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setFilterStatus("Tous")}>
                  Tous
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("Actif")}>
                  Actif
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setFilterStatus("Stock faible")}
                >
                  Stock faible
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus("Rupture")}>
                  Rupture
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tableau des produits */}
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100 dark:bg-orange-950/50">
                <TableRow>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Produit
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Référence
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Catégorie
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Prix
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Stock
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Vendus
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Statut
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredArticles.map((article) => (
                  <TableRow
                    key={article.id}
                    className="hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                          <Package className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-orange-900 dark:text-orange-100">
                            {article.designation}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-orange-700 dark:text-orange-300 font-mono">
                      {article.code_article || "-"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-orange-200 text-orange-700 dark:border-orange-700 dark:text-orange-300"
                      >
                        {article.categorie || "Non classé"}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-orange-800 dark:text-orange-200">
                      {Number(article.prix_unitaire || 0).toFixed(2)} €
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div
                          className={`font-semibold ${
                            (article.stock_quantite || 0) === 0
                              ? "text-red-600"
                              : (article.stock_quantite || 0) <=
                                (article.stock_minimum || 0)
                              ? "text-yellow-600"
                              : "text-green-600"
                          }`}
                        >
                          {article.stock_quantite || 0}
                        </div>
                        <div className="text-xs text-orange-500 dark:text-orange-400">
                          Min: {article.stock_minimum || 0}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-orange-800 dark:text-orange-200">
                      {article.unite || "unité"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={article.actif ? "default" : "secondary"}>
                        {article.actif ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => voirDetailArticle(article)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
                          onClick={() => modifierArticle(article)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400"
                          onClick={() => setArticleToDelete(article)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Dialog de confirmation de suppression */}
      <Dialog
        open={articleToDelete !== null}
        onOpenChange={() => setArticleToDelete(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
          </DialogHeader>
          <p>
            Êtes-vous sûr de vouloir supprimer l'article{" "}
            <strong>{articleToDelete?.designation}</strong> ?
            <br />
            Cette action est irréversible.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setArticleToDelete(null)}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={confirmerSuppression}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
