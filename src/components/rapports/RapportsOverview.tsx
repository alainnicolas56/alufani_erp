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
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Euro,
  Package,
  ShoppingCart,
  Calendar,
  Download,
  Filter,
  FileText,
  PieChart,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Données simulées pour les rapports
const ventesParMois = [
  { mois: "Jan", ventes: 45600, commandes: 89, clients: 24 },
  { mois: "Fév", ventes: 52400, commandes: 102, clients: 31 },
  { mois: "Mar", ventes: 48200, commandes: 94, clients: 28 },
  { mois: "Avr", ventes: 61800, commandes: 118, clients: 42 },
  { mois: "Mai", ventes: 58900, commandes: 112, clients: 38 },
  { mois: "Jun", ventes: 72100, commandes: 141, clients: 47 },
  { mois: "Jul", ventes: 69800, commandes: 134, clients: 45 },
  { mois: "Aoû", ventes: 76500, commandes: 148, clients: 52 },
];

const ventesParCategorie = [
  {
    categorie: "Électronique",
    ventes: 285600,
    pourcentage: 42,
    couleur: "#FF6B35",
  },
  {
    categorie: "Mobilier",
    ventes: 189400,
    pourcentage: 28,
    couleur: "#F7931E",
  },
  {
    categorie: "Vêtements",
    ventes: 132700,
    pourcentage: 19,
    couleur: "#FFD23F",
  },
  { categorie: "Sports", ventes: 74800, pourcentage: 11, couleur: "#06FFA5" },
];

const topClients = [
  {
    nom: "Tech Solutions",
    chiffreAffaires: 45600,
    commandes: 12,
    evolution: "+15%",
  },
  {
    nom: "Innovation Lab",
    chiffreAffaires: 38900,
    commandes: 8,
    evolution: "+22%",
  },
  {
    nom: "Design Studio",
    chiffreAffaires: 32100,
    commandes: 15,
    evolution: "+8%",
  },
  {
    nom: "Commerce Plus",
    chiffreAffaires: 28400,
    commandes: 6,
    evolution: "-5%",
  },
  {
    nom: "StartUp Pro",
    chiffreAffaires: 24700,
    commandes: 9,
    evolution: "+12%",
  },
];

const topProduits = [
  {
    nom: "Ordinateur portable Pro",
    vendus: 89,
    chiffreAffaires: 115700,
    evolution: "+18%",
  },
  {
    nom: "Smartphone Ultra",
    vendus: 156,
    chiffreAffaires: 140400,
    evolution: "+24%",
  },
  {
    nom: "Casque audio sans fil",
    vendus: 445,
    chiffreAffaires: 89000,
    evolution: "+35%",
  },
  {
    nom: "Chaise de bureau",
    vendus: 78,
    chiffreAffaires: 23400,
    evolution: "+12%",
  },
  {
    nom: "Table de réunion",
    vendus: 34,
    chiffreAffaires: 20400,
    evolution: "+8%",
  },
];

const kpiData = [
  {
    label: "Chiffre d'affaires",
    valeur: "542,700 €",
    evolution: "+18.5%",
    tendance: "up",
    icon: Euro,
    couleur: "text-green-600",
  },
  {
    label: "Nombre de commandes",
    valeur: "1,147",
    evolution: "+12.3%",
    tendance: "up",
    icon: ShoppingCart,
    couleur: "text-blue-600",
  },
  {
    label: "Nouveaux clients",
    valeur: "342",
    evolution: "+25.8%",
    tendance: "up",
    icon: Users,
    couleur: "text-purple-600",
  },
  {
    label: "Panier moyen",
    valeur: "473 €",
    evolution: "-2.1%",
    tendance: "down",
    icon: Package,
    couleur: "text-orange-600",
  },
];

const COLORS = ["#FF6B35", "#F7931E", "#FFD23F", "#06FFA5", "#4ECDC4"];

export default function RapportsOverview() {
  const [periodeSelectionnee, setPeriodeSelectionnee] = useState("8months");
  const [typeRapport, setTypeRapport] = useState("ventes");

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100">
            Rapports & Analytics
          </h1>
          <p className="text-orange-600 dark:text-orange-400 text-lg">
            Analysez vos performances et prenez des décisions éclairées
          </p>
        </div>

        <div className="flex gap-2">
          <Select
            value={periodeSelectionnee}
            onValueChange={setPeriodeSelectionnee}
          >
            <SelectTrigger className="w-48 border-orange-200 dark:border-orange-800">
              <SelectValue placeholder="Sélectionner une période" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Dernier mois</SelectItem>
              <SelectItem value="3months">3 derniers mois</SelectItem>
              <SelectItem value="6months">6 derniers mois</SelectItem>
              <SelectItem value="8months">8 derniers mois</SelectItem>
              <SelectItem value="1year">Dernière année</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            className="border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400"
          >
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* KPI principaux */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => (
          <Card
            key={index}
            className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
                    {kpi.label}
                  </p>
                  <div className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                    {kpi.valeur}
                  </div>
                  <div className="flex items-center space-x-2">
                    {kpi.tendance === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        kpi.tendance === "up"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {kpi.evolution}
                    </span>
                  </div>
                </div>
                <div
                  className={`h-12 w-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center shadow-lg`}
                >
                  <kpi.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Graphiques principaux */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Évolution des ventes */}
        <Card className="lg:col-span-2 border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Évolution des ventes
            </CardTitle>
            <CardDescription className="text-orange-600 dark:text-orange-400">
              Chiffre d'affaires et nombre de commandes par mois
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <AreaChart data={ventesParMois}>
                  <defs>
                    <linearGradient
                      id="ventesGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#FF6B35"
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="95%"
                        stopColor="#FF6B35"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#F7931E"
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey="mois"
                    stroke="#D97706"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="#D97706"
                    fontSize={12}
                    tickFormatter={(value) => `€${value.toLocaleString()}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFF7ED",
                      border: "1px solid #FB923C",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value: number, name: string) => [
                      name === "ventes" ? `€${value.toLocaleString()}` : value,
                      name === "ventes" ? "Chiffre d'affaires" : "Commandes",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="ventes"
                    stroke="#FF6B35"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#ventesGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Répartition par catégorie */}
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Ventes par catégorie
            </CardTitle>
            <CardDescription className="text-orange-600 dark:text-orange-400">
              Répartition du chiffre d'affaires
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <RechartsPieChart>
                  <Pie
                    data={ventesParCategorie}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="ventes"
                  >
                    {ventesParCategorie.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.couleur}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [
                      `€${value.toLocaleString()}`,
                      "Ventes",
                    ]}
                    contentStyle={{
                      backgroundColor: "#FFF7ED",
                      border: "1px solid #FB923C",
                      borderRadius: "8px",
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {ventesParCategorie.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.couleur }}
                    />
                    <span className="text-sm text-orange-700 dark:text-orange-300">
                      {item.categorie}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-orange-900 dark:text-orange-100">
                    {item.pourcentage}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tableaux de bord détaillés */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top clients */}
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Top 5 clients
            </CardTitle>
            <CardDescription className="text-orange-600 dark:text-orange-400">
              Clients générant le plus de chiffre d'affaires
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topClients.map((client, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg border border-orange-100 dark:border-orange-900"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-orange-900 dark:text-orange-100">
                        {client.nom}
                      </p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">
                        {client.commandes} commandes
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-900 dark:text-orange-100">
                      €{client.chiffreAffaires.toLocaleString()}
                    </p>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        client.evolution.startsWith("+")
                          ? "border-green-200 text-green-700 dark:border-green-800 dark:text-green-300"
                          : "border-red-200 text-red-700 dark:border-red-800 dark:text-red-300"
                      }`}
                    >
                      {client.evolution}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top produits */}
        <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
              <Package className="h-5 w-5" />
              Top 5 produits
            </CardTitle>
            <CardDescription className="text-orange-600 dark:text-orange-400">
              Produits les plus vendus
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProduits.map((produit, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg border border-orange-100 dark:border-orange-900"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-orange-900 dark:text-orange-100">
                        {produit.nom}
                      </p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">
                        {produit.vendus} vendus
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-900 dark:text-orange-100">
                      €{produit.chiffreAffaires.toLocaleString()}
                    </p>
                    <Badge
                      variant="outline"
                      className="text-xs border-green-200 text-green-700 dark:border-green-800 dark:text-green-300"
                    >
                      {produit.evolution}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Résumé de période */}
      <Card className="border-orange-200 dark:border-orange-800 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Résumé de la période
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                98.5%
              </div>
              <p className="text-orange-800 dark:text-orange-200">
                Taux de satisfaction client
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                24h
              </div>
              <p className="text-orange-800 dark:text-orange-200">
                Délai moyen de livraison
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                473 €
              </div>
              <p className="text-orange-800 dark:text-orange-200">
                Panier moyen
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
