"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart3, TrendingUp } from "lucide-react";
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
} from "recharts";

// Données simulées pour les graphiques
const salesData = [
  { month: "Jan", ventes: 12400, commandes: 24 },
  { month: "Fév", ventes: 15600, commandes: 31 },
  { month: "Mar", ventes: 18200, commandes: 36 },
  { month: "Avr", ventes: 16800, commandes: 33 },
  { month: "Mai", ventes: 21400, commandes: 42 },
  { month: "Jun", ventes: 24600, commandes: 49 },
  { month: "Jul", ventes: 23800, commandes: 47 },
  { month: "Aoû", ventes: 26200, commandes: 52 },
  { month: "Sep", ventes: 28600, commandes: 57 },
  { month: "Oct", ventes: 25400, commandes: 51 },
  { month: "Nov", ventes: 29800, commandes: 59 },
  { month: "Déc", ventes: 32200, commandes: 64 },
];

const productData = [
  { category: "Électronique", ventes: 45600, couleur: "#FF6B35" },
  { category: "Vêtements", ventes: 32400, couleur: "#F7931E" },
  { category: "Mobilier", ventes: 28900, couleur: "#FFD23F" },
  { category: "Sports", ventes: 21300, couleur: "#06FFA5" },
  { category: "Livres", ventes: 18700, couleur: "#4ECDC4" },
];

export function SalesChart() {
  return (
    <Card className="border-orange-200 dark:border-orange-800 shadow-lg bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20">
      <CardHeader>
        <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Évolution des ventes
        </CardTitle>
        <CardDescription className="text-orange-600 dark:text-orange-400">
          Chiffre d'affaires et nombre de commandes sur 12 mois
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Graphique des ventes mensuelles */}
          <div className="h-80">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient
                    id="salesGradient"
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
                  dataKey="month"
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
                  labelStyle={{ color: "#9A3412" }}
                />
                <Area
                  type="monotone"
                  dataKey="ventes"
                  stroke="#FF6B35"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Graphique des ventes par catégorie */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Ventes par catégorie
            </h3>
            <div className="h-64">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={productData}
                  layout="horizontal"
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#F7931E"
                    opacity={0.3}
                  />
                  <XAxis
                    type="number"
                    stroke="#D97706"
                    fontSize={12}
                    tickFormatter={(value) => `€${value.toLocaleString()}`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    stroke="#D97706"
                    fontSize={12}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFF7ED",
                      border: "1px solid #FB923C",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(value: number) => [
                      `€${value.toLocaleString()}`,
                      "Ventes",
                    ]}
                    labelStyle={{ color: "#9A3412" }}
                  />
                  <Bar
                    dataKey="ventes"
                    fill="#FF6B35"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
