"use client";

import React, { useState } from "react";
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
  Building2,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Warehouse,
  BarChart3,
  Filter,
  MapPin,
} from "lucide-react";
import Link from "next/link";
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
import { Progress } from "@/components/ui/progress";

// Données simulées de l'inventaire
const inventaireData = [
  {
    id: 1,
    produit: "Ordinateur portable Pro",
    reference: "ORD-001",
    categorie: "Électronique",
    entrepot: "Entrepôt A",
    emplacement: "A-01-15",
    stockActuel: 25,
    stockMin: 10,
    stockMax: 50,
    coutUnitaire: 1000,
    valeur: 25000,
    dernierMouvement: "2024-08-15",
    typeMouvement: "Entrée",
    quantiteMouvement: 10,
  },
  {
    id: 2,
    produit: "Chaise de bureau ergonomique",
    reference: "CHR-002",
    categorie: "Mobilier",
    entrepot: "Entrepôt B",
    emplacement: "B-03-08",
    stockActuel: 8,
    stockMin: 15,
    stockMax: 30,
    coutUnitaire: 250,
    valeur: 2000,
    dernierMouvement: "2024-08-14",
    typeMouvement: "Sortie",
    quantiteMouvement: 5,
  },
  {
    id: 3,
    produit: "Smartphone Ultra",
    reference: "TEL-003",
    categorie: "Électronique",
    entrepot: "Entrepôt A",
    emplacement: "A-02-22",
    stockActuel: 42,
    stockMin: 20,
    stockMax: 100,
    coutUnitaire: 650,
    valeur: 27300,
    dernierMouvement: "2024-08-13",
    typeMouvement: "Sortie",
    quantiteMouvement: 8,
  },
  {
    id: 4,
    produit: "Table de réunion",
    reference: "TAB-004",
    categorie: "Mobilier",
    entrepot: "Entrepôt C",
    emplacement: "C-01-05",
    stockActuel: 3,
    stockMin: 5,
    stockMax: 15,
    coutUnitaire: 450,
    valeur: 1350,
    dernierMouvement: "2024-08-12",
    typeMouvement: "Sortie",
    quantiteMouvement: 2,
  },
  {
    id: 5,
    produit: "Casque audio sans fil",
    reference: "CAS-005",
    categorie: "Électronique",
    entrepot: "Entrepôt A",
    emplacement: "A-03-10",
    stockActuel: 0,
    stockMin: 10,
    stockMax: 50,
    coutUnitaire: 150,
    valeur: 0,
    dernierMouvement: "2024-08-10",
    typeMouvement: "Sortie",
    quantiteMouvement: 15,
  },
];

const entrepots = ["Tous", "Entrepôt A", "Entrepôt B", "Entrepôt C"];
const categories = [
  "Toutes",
  "Électronique",
  "Mobilier",
  "Vêtements",
  "Sports",
  "Livres",
];

export default function InventaireOverview() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEntrepot, setFilterEntrepot] = useState("Tous");
  const [filterCategorie, setFilterCategorie] = useState("Toutes");

  const filteredInventaire = inventaireData.filter((item) => {
    const matchesSearch =
      item.produit.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.emplacement.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesEntrepot =
      filterEntrepot === "Tous" || item.entrepot === filterEntrepot;
    const matchesCategorie =
      filterCategorie === "Toutes" || item.categorie === filterCategorie;

    return matchesSearch && matchesEntrepot && matchesCategorie;
  });

  const totalProduits = inventaireData.length;
  const valeurTotaleStock = inventaireData.reduce(
    (sum, item) => sum + item.valeur,
    0
  );
  const alertesStock = inventaireData.filter(
    (item) => item.stockActuel <= item.stockMin
  ).length;
  const ruptures = inventaireData.filter(
    (item) => item.stockActuel === 0
  ).length;

  const getStockStatus = (item: (typeof inventaireData)[0]) => {
    if (item.stockActuel === 0)
      return {
        status: "Rupture",
        color: "text-red-600",
        bgColor: "bg-red-100 dark:bg-red-950/20",
      };
    if (item.stockActuel <= item.stockMin)
      return {
        status: "Stock faible",
        color: "text-yellow-600",
        bgColor: "bg-yellow-100 dark:bg-yellow-950/20",
      };
    if (item.stockActuel >= item.stockMax * 0.8)
      return {
        status: "Stock élevé",
        color: "text-blue-600",
        bgColor: "bg-blue-100 dark:bg-blue-950/20",
      };
    return {
      status: "Normal",
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/20",
    };
  };

  const getStockPercentage = (item: (typeof inventaireData)[0]) => {
    return Math.min((item.stockActuel / item.stockMax) * 100, 100);
  };

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Gestion de l'inventaire
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Suivez vos stocks et gérez vos entrepôts
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Rapport stock
          </Button>
          <Button
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg"
            asChild
          >
            <Link href="/dashboard/inventaire/mouvement">
              <Plus className="h-4 w-4 mr-2" />
              Mouvement de stock
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                  Total produits
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {totalProduits}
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
                  Valeur du stock
                </p>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {valeurTotaleStock.toLocaleString()} €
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
                  Alertes stock
                </p>
                <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                  {alertesStock}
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
                  {ruptures}
                </div>
              </div>
              <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <TrendingDown className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertes critiques */}
      {(alertesStock > 0 || ruptures > 0) && (
        <Card className="border-red-200 dark:border-red-800 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
          <CardHeader>
            <CardTitle className="text-red-800 dark:text-red-200 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alertes critiques
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {ruptures > 0 && (
                <div className="p-3 bg-red-100 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800">
                  <p className="text-red-800 dark:text-red-200 font-semibold">
                    🚨 {ruptures} produit(s) en rupture de stock
                  </p>
                  <div className="mt-2 space-y-1">
                    {inventaireData
                      .filter((item) => item.stockActuel === 0)
                      .map((item) => (
                        <p
                          key={item.id}
                          className="text-red-700 dark:text-red-300 text-sm"
                        >
                          • {item.produit} ({item.reference}) - {item.entrepot}
                        </p>
                      ))}
                  </div>
                </div>
              )}

              {alertesStock > 0 && (
                <div className="p-3 bg-yellow-100 dark:bg-yellow-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="text-yellow-800 dark:text-yellow-200 font-semibold">
                    ⚠️ {alertesStock} produit(s) avec stock faible
                  </p>
                  <div className="mt-2 space-y-1">
                    {inventaireData
                      .filter(
                        (item) =>
                          item.stockActuel <= item.stockMin &&
                          item.stockActuel > 0
                      )
                      .map((item) => (
                        <p
                          key={item.id}
                          className="text-yellow-700 dark:text-yellow-300 text-sm"
                        >
                          • {item.produit} ({item.reference}) - Stock:{" "}
                          {item.stockActuel}/{item.stockMin}
                        </p>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventaire détaillé */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Inventaire détaillé
          </CardTitle>
          <CardDescription className="text-orange-600 dark:text-orange-400">
            Vue d'ensemble des stocks par entrepôt et emplacement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filtres de recherche */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
              <Input
                placeholder="Rechercher par produit, référence ou emplacement..."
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
                  <Warehouse className="h-4 w-4 mr-2" />
                  Entrepôt: {filterEntrepot}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filtrer par entrepôt</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {entrepots.map((entrepot) => (
                  <DropdownMenuItem
                    key={entrepot}
                    onClick={() => setFilterEntrepot(entrepot)}
                  >
                    {entrepot}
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
                  Catégorie: {filterCategorie}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filtrer par catégorie</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map((categorie) => (
                  <DropdownMenuItem
                    key={categorie}
                    onClick={() => setFilterCategorie(categorie)}
                  >
                    {categorie}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tableau de l'inventaire */}
          <div className="rounded-lg border border-orange-200 dark:border-orange-800 overflow-hidden">
            <Table>
              <TableHeader className="bg-orange-100 dark:bg-orange-950/50">
                <TableRow>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Produit
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Emplacement
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Stock actuel
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Niveau stock
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Valeur
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Dernier mouvement
                  </TableHead>
                  <TableHead className="text-orange-800 dark:text-orange-200">
                    Statut
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventaire.map((item) => {
                  const stockStatus = getStockStatus(item);
                  const stockPercentage = getStockPercentage(item);

                  return (
                    <TableRow
                      key={item.id}
                      className="hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
                    >
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-semibold text-orange-900 dark:text-orange-100">
                            {item.produit}
                          </div>
                          <div className="text-sm text-orange-600 dark:text-orange-400">
                            {item.reference} • {item.categorie}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                            <Building2 className="h-4 w-4" />
                            {item.entrepot}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
                            <MapPin className="h-3 w-3" />
                            {item.emplacement}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div
                            className={`text-lg font-bold ${stockStatus.color}`}
                          >
                            {item.stockActuel}
                          </div>
                          <div className="text-xs text-orange-500 dark:text-orange-400">
                            Min: {item.stockMin} | Max: {item.stockMax}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Progress
                            value={stockPercentage}
                            className={`h-2 ${
                              item.stockActuel === 0
                                ? "[&>div]:bg-red-500"
                                : item.stockActuel <= item.stockMin
                                ? "[&>div]:bg-yellow-500"
                                : "[&>div]:bg-green-500"
                            }`}
                          />
                          <div className="text-xs text-orange-600 dark:text-orange-400">
                            {stockPercentage.toFixed(0)}% de la capacité
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-orange-800 dark:text-orange-200">
                        {item.valeur.toLocaleString()} €
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm text-orange-700 dark:text-orange-300">
                            {new Date(item.dernierMouvement).toLocaleDateString(
                              "fr-FR"
                            )}
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              item.typeMouvement === "Entrée"
                                ? "border-green-200 text-green-700 dark:border-green-800 dark:text-green-300"
                                : "border-red-200 text-red-700 dark:border-red-800 dark:text-red-300"
                            }`}
                          >
                            {item.typeMouvement} ({item.quantiteMouvement})
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            stockStatus.bgColor +
                            " " +
                            stockStatus.color +
                            " border-0"
                          }
                        >
                          {stockStatus.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
