"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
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
  DollarSign,
  CreditCard,
  Wallet,
  PieChart,
  BarChart3,
  Calendar,
  Download,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Euro,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Données simulées pour les finances
const financialData = {
  revenue: {
    monthly: 245678,
    yearly: 2847934,
    growth: 12.5,
    trend: "up" as const,
  },
  expenses: {
    monthly: 187345,
    yearly: 2145623,
    growth: -3.2,
    trend: "down" as const,
  },
  profit: {
    monthly: 58333,
    yearly: 702311,
    margin: 23.7,
    trend: "up" as const,
  },
  cashFlow: {
    current: 156789,
    trend: "up" as const,
    growth: 8.9,
  },
};

const expenseCategories = [
  { name: "Salaires", amount: 89450, percentage: 47.8, color: "bg-blue-500" },
  { name: "Matériaux", amount: 45230, percentage: 24.1, color: "bg-green-500" },
  {
    name: "Logistique",
    amount: 28560,
    percentage: 15.2,
    color: "bg-orange-500",
  },
  { name: "Marketing", amount: 15670, percentage: 8.4, color: "bg-purple-500" },
  { name: "Autres", amount: 8435, percentage: 4.5, color: "bg-gray-500" },
];

const recentTransactions = [
  {
    id: 1,
    type: "income",
    description: "Facture #2024-001 - Client ABC",
    amount: 12500,
    date: "2025-08-20",
    status: "completed",
  },
  {
    id: 2,
    type: "expense",
    description: "Achat matériaux - Fournisseur XYZ",
    amount: -8750,
    date: "2025-08-19",
    status: "completed",
  },
  {
    id: 3,
    type: "income",
    description: "Virement bancaire - Client DEF",
    amount: 25000,
    date: "2025-08-18",
    status: "pending",
  },
  {
    id: 4,
    type: "expense",
    description: "Salaires équipe production",
    amount: -45000,
    date: "2025-08-15",
    status: "completed",
  },
];

const invoiceStatus = {
  paid: { count: 156, amount: 387564 },
  pending: { count: 23, amount: 67890 },
  overdue: { count: 8, amount: 15670 },
};

export default function FinancesPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
  };

  return (
    <DashboardLayout>
      <div className="main-content space-y-8">
        {/* En-tête */}
        <div className="page-header space-y-2">
          <h1 className="text-4xl font-bold text-primary">Finances</h1>
          <p className="text-muted-foreground text-lg">
            Analyse complète de la situation financière de l'entreprise
          </p>
        </div>

        {/* Indicateurs principaux */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Chiffre d'affaires */}
          <Card className="themed-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Chiffre d'affaires
                  </p>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(financialData.revenue.monthly)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        {formatPercentage(financialData.revenue.growth)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        vs mois dernier
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dépenses */}
          <Card className="themed-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Dépenses
                  </p>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(financialData.expenses.monthly)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingDown className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        {formatPercentage(
                          Math.abs(financialData.expenses.growth)
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        de réduction
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-500 shadow-lg">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bénéfices */}
          <Card className="themed-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Bénéfice net
                  </p>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(financialData.profit.monthly)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-medium text-primary">
                        Marge: {financialData.profit.margin}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trésorerie */}
          <Card className="themed-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Trésorerie
                  </p>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(financialData.cashFlow.current)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        {formatPercentage(financialData.cashFlow.growth)}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ce mois
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                  <Euro className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Répartition des dépenses */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Répartition des dépenses
            </CardTitle>
            <CardDescription>
              Analyse des principales catégories de dépenses ce mois
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {expenseCategories.map((category, index) => (
              <div
                key={index}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-3 h-3 rounded-full ${category.color}`}
                    ></div>
                    <span className="font-medium text-primary">
                      {category.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary">
                      {formatCurrency(category.amount)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {category.percentage}%
                    </div>
                  </div>
                </div>
                <Progress
                  value={category.percentage}
                  className="h-2"
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* État des factures et transactions récentes */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* État des factures */}
          <Card className="themed-card">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <FileText className="h-5 w-5" />
                État des factures
              </CardTitle>
              <CardDescription>Suivi des paiements et créances</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-primary">Payées</p>
                      <p className="text-sm text-muted-foreground">
                        {invoiceStatus.paid.count} factures
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">
                      {formatCurrency(invoiceStatus.paid.amount)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="font-medium text-primary">En attente</p>
                      <p className="text-sm text-muted-foreground">
                        {invoiceStatus.pending.count} factures
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">
                      {formatCurrency(invoiceStatus.pending.amount)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-red-700 dark:text-red-400">
                        En retard
                      </p>
                      <p className="text-sm text-red-600 dark:text-red-500">
                        {invoiceStatus.overdue.count} factures
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-700 dark:text-red-400">
                      {formatCurrency(invoiceStatus.overdue.amount)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transactions récentes */}
          <Card className="themed-card">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Transactions récentes
              </CardTitle>
              <CardDescription>
                Dernières opérations financières
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          transaction.type === "income"
                            ? "bg-green-100 dark:bg-green-900/20"
                            : "bg-red-100 dark:bg-red-900/20"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-primary text-sm">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString(
                            "fr-FR"
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-semibold ${
                          transaction.amount > 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <Badge
                        variant={
                          transaction.status === "completed"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {transaction.status === "completed"
                          ? "Validée"
                          : "En attente"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions rapides */}
        <Card className="themed-card">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Actions rapides
            </CardTitle>
            <CardDescription>
              Accès rapide aux fonctions financières importantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                className="themed-button h-16 flex-col gap-2"
                variant="outline"
              >
                <FileText className="h-5 w-5" />
                Nouvelle facture
              </Button>
              <Button
                className="themed-button h-16 flex-col gap-2"
                variant="outline"
              >
                <Download className="h-5 w-5" />
                Exporter données
              </Button>
              <Button
                className="themed-button h-16 flex-col gap-2"
                variant="outline"
              >
                <BarChart3 className="h-5 w-5" />
                Rapport mensuel
              </Button>
              <Button
                className="themed-button h-16 flex-col gap-2"
                variant="outline"
              >
                <Calendar className="h-5 w-5" />
                Planifier budget
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
