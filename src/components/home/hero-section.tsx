import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import {
  BarChart3,
  Users,
  Package,
  ShoppingCart,
  Shield,
  Clock,
  TrendingUp,
} from "lucide-react";

export default async function HeroSection() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard"); // If user is authenticated, redirect to dashboard
  }

  const features = [
    {
      icon: BarChart3,
      title: "Analytics avancés",
      description: "Suivez vos performances en temps réel",
    },
    {
      icon: Users,
      title: "Gestion clients",
      description: "Organisez votre base clients efficacement",
    },
    {
      icon: Package,
      title: "Inventaire intelligent",
      description: "Gérez vos stocks automatiquement",
    },
    {
      icon: ShoppingCart,
      title: "Commandes simplifiées",
      description: "Processus de commande optimisé",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-950/20 dark:via-amber-950/20 dark:to-yellow-950/20 pt-20 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-orange-900 dark:text-orange-100">
              <span className="block">Votre ERP</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500">
                Nouvelle Génération
              </span>
            </h1>
            <p className="text-xl text-orange-700 dark:text-orange-300 max-w-3xl mx-auto leading-relaxed">
              Transformez votre entreprise avec une plateforme ERP moderne et
              intuitive. Gérez vos clients, produits, commandes et finances en
              toute simplicité.
            </p>
          </div>

          {/* Bouton de connexion principal */}
          <div className="flex flex-col items-center gap-6">
            <Button
              className="px-16 py-8 text-xl font-bold rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 text-white shadow-2xl shadow-orange-500/50 transform hover:scale-105 transition-all duration-300 border-0"
              asChild
            >
              <Link
                href="/sign-in"
                className="flex items-center gap-3"
              >
                <Shield className="h-6 w-6" />
                Accéder à votre ERP
              </Link>
            </Button>

            <div className="flex items-center gap-3 text-orange-600 dark:text-orange-400">
              <Clock className="h-5 w-5" />
              <span className="text-lg">Connexion sécurisée avec </span>
              <Image
                src="/svg/icon-clerk.svg"
                alt="Clerk Logo"
                width={60}
                height={60} 
                className=""
              />
            </div>
          </div>

          {/* Features cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-orange-200 dark:border-orange-800 bg-white/80 dark:bg-gray-900/80 hover:shadow-2xl hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">
                    {feature.title}
                  </h3>
                  <p className="text-orange-600 dark:text-orange-400 text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Section témoignage/statistiques */}
          <div className="mt-20 p-8 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 rounded-3xl shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 flex items-center justify-center gap-2">
                  <TrendingUp className="h-8 w-8" />
                  98%
                </div>
                <p className="text-orange-800 dark:text-orange-200 font-medium">
                  Satisfaction client
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                  24/7
                </div>
                <p className="text-orange-800 dark:text-orange-200 font-medium">
                  Support disponible
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                  +50%
                </div>
                <p className="text-orange-800 dark:text-orange-200 font-medium">
                  Gain de productivité
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
