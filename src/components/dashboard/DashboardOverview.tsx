"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  ShoppingCart,
  Plus,
  Eye,
  BarChart3,
} from "lucide-react";
import { MdOutlineEuroSymbol } from "react-icons/md";
import Link from "next/link";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { SalesChart } from "@/components/dashboard/SalesChart";

// Données simulées pour la démo
const statsData: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: typeof TrendingUp | typeof Users | typeof ShoppingCart | typeof Package;
  color: "green" | "blue" | "orange" | "purple";
}[] = [
  {
    title: "Chiffre d'affaires",
    value: "245,678 €",
    change: "+12.5%",
    trend: "up",
    icon: TrendingUp,
    color: "green",
  },
  {
    title: "Nouveaux clients",
    value: "156",
    change: "+8.2%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Commandes en cours",
    value: "23",
    change: "-2.1%",
    trend: "down",
    icon: ShoppingCart,
    color: "orange",
  },
  {
    title: "Produits en stock",
    value: "1,234",
    change: "+5.7%",
    trend: "up",
    icon: Package,
    color: "purple",
  },
];

const quickActions = [
  {
    title: "Nouvelle commande",
    description: "Créer une nouvelle commande client",
    href: "/dashboard/commandes/nouvelle",
    icon: Plus,
    color: "bg-gradient-to-r from-green-500 to-emerald-500",
  },
  {
    title: "Ajouter un client",
    description: "Enregistrer un nouveau client",
    href: "/dashboard/clients/nouveau",
    icon: Users,
    color: "bg-gradient-to-r from-blue-500 to-cyan-500",
  },
  {
    title: "Créer une facture",
    description: "Générer une nouvelle facture",
    href: "/dashboard/factures/nouvelle",
    icon: MdOutlineEuroSymbol,
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  {
    title: "Voir les rapports",
    description: "Consulter les analyses détaillées",
    href: "/dashboard/rapports",
    icon: BarChart3,
    color: "bg-gradient-to-r from-orange-500 to-red-500",
  },
];

export default function DashboardOverview() {
  return (
    <div className="main-content space-y-8">
      {/* En-tête avec salutation */}
      <div className="page-header space-y-2">
        <h1 className="text-4xl font-bold text-primary">Tableau de bord</h1>
        <p className="text-muted-foreground text-lg">
          Bienvenue sur votre plateforme ERP. Voici un aperçu de votre activité.
        </p>
      </div>

      {/* Statistiques principales */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            {...stat}
          />
        ))}
      </div>

      {/* Actions rapides */}
      <Card className="themed-card shadow-lg">
        <CardHeader>
          <CardTitle className="text-primary flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Actions rapides
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Accédez rapidement aux fonctions les plus utilisées
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
              >
                <Card className="themed-card group hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${action.color} shadow-lg`}
                      >
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary group-hover:text-primary/80">
                          {action.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Graphique et activité récente */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Graphique des ventes */}
        <div className="lg:col-span-2">
          <SalesChart />
        </div>

        {/* Activité récente */}
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>

      {/* Alertes et notifications */}
      <Card className="themed-card shadow-lg">
        <CardHeader>
          <CardTitle className="text-primary flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Alertes importantes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
              <div className="space-y-1">
                <p className="font-medium text-primary">
                  Stock faible pour 3 produits
                </p>
                <p className="text-sm text-muted-foreground">
                  Vérifiez l'inventaire pour éviter les ruptures
                </p>
              </div>
              <Badge
                variant="destructive"
                className="bg-red-500 hover:bg-red-600"
              >
                Urgent
              </Badge>
            </div>

            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
              <div className="space-y-1">
                <p className="font-medium text-primary">
                  5 factures en attente de paiement
                </p>
                <p className="text-sm text-muted-foreground">
                  Total : 12,450 € - Échéance dans 3 jours
                </p>
              </div>
              <Badge
                variant="secondary"
                className="bg-yellow-500 hover:bg-yellow-600 text-white"
              >
                À suivre
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
