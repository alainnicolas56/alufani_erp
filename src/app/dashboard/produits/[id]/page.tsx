"use client";

import React, { useState, useEffect, use } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Edit,
  Package,
  Euro,
  Hash,
  Tag,
  BarChart3,
  Warehouse,
  Activity,
  Calendar,
  User,
  Camera,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

interface Produit {
  id: number;
  designation: string;
  description?: string;
  prix_unitaire: number;
  unite: string;
  taux_tva: number;
  code_article?: string;
  stock_quantite: number;
  stock_minimum: number;
  categorie?: string;
  actif: boolean;
  photo?: string;
  date_creation?: string;
  date_modification?: string;
}

export default function ProduitDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [produit, setProduit] = useState<Produit | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProduit = async () => {
      try {
        // Simulation des données
        const mockProduit: Produit = {
          id: parseInt(id),
          designation: "MacBook Pro 16 pouces",
          description:
            "Ordinateur portable professionnel Apple avec puce M3 Pro, écran Liquid Retina XDR 16 pouces, 18 Go de mémoire unifiée et SSD de 512 Go.",
          prix_unitaire: 2799.0,
          unite: "unité",
          taux_tva: 21,
          code_article: "MBP16-M3-512",
          stock_quantite: 15,
          stock_minimum: 5,
          categorie: "Informatique",
          actif: true,
          photo: "/images/macbook-pro.jpg",
          date_creation: "2024-01-15",
          date_modification: "2024-08-20",
        };

        setProduit(mockProduit);
      } catch (error) {
        console.error("Erreur lors du chargement du produit:", error);
        toast.error("Erreur lors du chargement du produit");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduit();
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
        <div className="animate-pulse">
          <div className="h-32 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-xl mb-6"></div>
          <div className="space-y-4">
            <div className="h-48 bg-blue-200 rounded-xl"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64 bg-blue-200 rounded-xl"></div>
              <div className="h-64 bg-blue-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!produit) {
    return (
      <div className="space-y-6 bg-gradient-to-br from-red-50 to-pink-50 min-h-screen p-6">
        <Card className="border-red-200">
          <CardContent className="p-6 text-center">
            <Package className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-red-800 mb-2">
              Produit non trouvé
            </h2>
            <p className="text-red-600 mb-4">
              Le produit demandé n'existe pas ou a été supprimé.
            </p>
            <Button asChild>
              <Link href="/dashboard/produits">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux produits
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const prixTTC = produit.prix_unitaire * (1 + produit.taux_tva / 100);
  const stockStatus =
    produit.stock_quantite === 0
      ? "rupture"
      : produit.stock_quantite <= produit.stock_minimum
      ? "faible"
      : "normal";

  return (
    <div className="space-y-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href="/dashboard/produits">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">{produit.designation}</h1>
              <p className="text-blue-100">
                Détails du produit • Code: {produit.code_article || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge
              variant={produit.actif ? "default" : "secondary"}
              className={produit.actif ? "bg-green-500" : "bg-gray-500"}
            >
              {produit.actif ? "Actif" : "Inactif"}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              asChild
            >
              <Link href={`/dashboard/produits/${produit.id}/edit`}>
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Photo et informations principales */}
      <Card className="border-purple-200 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-100 to-indigo-100 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Photo */}
            <div className="lg:col-span-1">
              <div className="aspect-square rounded-xl bg-white border-2 border-purple-200 overflow-hidden shadow-lg">
                {produit.photo ? (
                  <img
                    src={produit.photo}
                    alt={produit.designation}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-100">
                    <Camera className="h-16 w-16 text-purple-400" />
                  </div>
                )}
              </div>
            </div>

            {/* Informations principales */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Informations générales
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Code article
                    </Label>
                    <div className="text-lg font-mono text-purple-800">
                      {produit.code_article || "N/A"}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      Catégorie
                    </Label>
                    <Badge
                      variant="outline"
                      className="mt-1 border-purple-200 text-purple-700"
                    >
                      {produit.categorie || "Non classé"}
                    </Badge>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm font-medium text-gray-600">
                      Description
                    </Label>
                    <p className="text-gray-800 mt-1">
                      {produit.description || "Aucune description disponible"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prix et TVA */}
        <Card className="border-green-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-50">
            <CardTitle className="flex items-center text-green-800">
              <Euro className="h-5 w-5 mr-2" />
              Tarification
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {produit.prix_unitaire.toFixed(2)} €
              </div>
              <div className="text-sm text-gray-600">
                HT par {produit.unite}
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">TVA ({produit.taux_tva}%)</span>
                <span className="font-medium">
                  {((produit.prix_unitaire * produit.taux_tva) / 100).toFixed(
                    2
                  )}{" "}
                  €
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Prix TTC</span>
                <span className="text-green-600">{prixTTC.toFixed(2)} €</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stock */}
        <Card className="border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-amber-50">
            <CardTitle className="flex items-center text-orange-800">
              <Warehouse className="h-5 w-5 mr-2" />
              Stock
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="text-center">
              <div
                className={`text-3xl font-bold ${
                  stockStatus === "rupture"
                    ? "text-red-600"
                    : stockStatus === "faible"
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                {produit.stock_quantite}
              </div>
              <div className="text-sm text-gray-600">en stock</div>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Stock minimum</span>
                <span className="font-medium">{produit.stock_minimum}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Statut</span>
                <Badge
                  variant={
                    stockStatus === "rupture"
                      ? "destructive"
                      : stockStatus === "faible"
                      ? "default"
                      : "secondary"
                  }
                  className={
                    stockStatus === "rupture"
                      ? "bg-red-500"
                      : stockStatus === "faible"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }
                >
                  {stockStatus === "rupture"
                    ? "Rupture"
                    : stockStatus === "faible"
                    ? "Stock faible"
                    : "Stock normal"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Informations système */}
        <Card className="border-blue-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-100 to-cyan-50">
            <CardTitle className="flex items-center text-blue-800">
              <Activity className="h-5 w-5 mr-2" />
              Informations
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                <div>
                  <div className="text-sm text-gray-600">Créé le</div>
                  <div className="font-medium">
                    {new Date(produit.date_creation || "").toLocaleDateString(
                      "fr-FR"
                    )}
                  </div>
                </div>
              </div>
              {produit.date_modification && (
                <div className="flex items-center space-x-2">
                  <Edit className="h-4 w-4 text-blue-500" />
                  <div>
                    <div className="text-sm text-gray-600">Modifié le</div>
                    <div className="font-medium">
                      {new Date(produit.date_modification).toLocaleDateString(
                        "fr-FR"
                      )}
                    </div>
                  </div>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Hash className="h-4 w-4 text-blue-500" />
                <div>
                  <div className="text-sm text-gray-600">ID Produit</div>
                  <div className="font-mono font-medium">#{produit.id}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Helper component
function Label({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`text-sm font-medium ${className}`}>{children}</div>;
}
