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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingCart, Users, DollarSign, Package, Clock } from "lucide-react";

// Données simulées pour l'activité récente
const recentActivities = [
  {
    id: 1,
    type: "order",
    title: "Nouvelle commande #CMD-001",
    description: "Commande de 5 produits par Jean Dupont",
    time: "Il y a 5 minutes",
    icon: ShoppingCart,
    color: "bg-green-500",
  },
  {
    id: 2,
    type: "client",
    title: "Nouveau client inscrit",
    description: "Marie Martin a créé son compte",
    time: "Il y a 15 minutes",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    id: 3,
    type: "payment",
    title: "Paiement reçu",
    description: "Facture #FAC-456 payée (2,450 €)",
    time: "Il y a 1 heure",
    icon: DollarSign,
    color: "bg-purple-500",
  },
  {
    id: 4,
    type: "stock",
    title: "Stock mis à jour",
    description: "15 nouveaux produits ajoutés",
    time: "Il y a 2 heures",
    icon: Package,
    color: "bg-orange-500",
  },
  {
    id: 5,
    type: "order",
    title: "Commande expédiée",
    description: "Commande #CMD-789 envoyée",
    time: "Il y a 3 heures",
    icon: ShoppingCart,
    color: "bg-teal-500",
  },
];

export function RecentActivity() {
  return (
    <Card className="border-orange-200 dark:border-orange-800 shadow-lg bg-gradient-to-br from-white to-orange-50 dark:from-gray-950 dark:to-orange-950/20">
      <CardHeader>
        <CardTitle className="text-orange-900 dark:text-orange-100 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Activité récente
        </CardTitle>
        <CardDescription className="text-orange-600 dark:text-orange-400">
          Les dernières actions sur votre plateforme
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-900/50 border border-orange-100 dark:border-orange-900 hover:shadow-md transition-shadow"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${activity.color} shadow-sm`}
              >
                <activity.icon className="h-4 w-4 text-white" />
              </div>

              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                  {activity.title}
                </p>
                <p className="text-xs text-orange-600 dark:text-orange-400">
                  {activity.description}
                </p>
                <p className="text-xs text-orange-500 dark:text-orange-500 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {activity.time}
                </p>
              </div>

              <Badge
                variant="outline"
                className="text-xs border-orange-200 text-orange-700 dark:border-orange-700 dark:text-orange-300"
              >
                {activity.type === "order" && "Commande"}
                {activity.type === "client" && "Client"}
                {activity.type === "payment" && "Paiement"}
                {activity.type === "stock" && "Stock"}
              </Badge>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-orange-200 dark:border-orange-800">
          <button className="w-full text-sm text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-200 font-medium transition-colors">
            Voir toute l'activité →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
