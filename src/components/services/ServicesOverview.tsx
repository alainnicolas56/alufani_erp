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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Code2,
  Clock,
  Calendar,
  CreditCard,
  CheckCircle,
  Star,
  Globe,
  Smartphone,
  Database,
  Shield,
  Zap,
  Users,
  ArrowRight,
  Euro,
} from "lucide-react";
import ServiceOrderForm from "./ServiceOrderForm";

interface ServicePlan {
  id: string;
  name: string;
  type: "ponctuel" | "mensuel" | "abonnement";
  price: number;
  unit: string;
  description: string;
  features: string[];
  popular?: boolean;
  color: string;
  icon: React.ElementType;
}

const serviceCategories = {
  developpement: {
    title: "Développement Web",
    description: "Solutions de développement sur mesure",
    icon: Code2,
    services: [
      {
        id: "dev-ponctuel",
        name: "Développement Ponctuel",
        type: "ponctuel" as const,
        price: 75,
        unit: "€/heure",
        description: "Développement à la demande pour projets spécifiques",
        features: [
          "Développement React/Next.js",
          "Intégrations API",
          "Corrections de bugs",
          "Optimisations de performance",
          "Support technique immédiat",
        ],
        popular: false,
        color: "border-blue-500 bg-blue-50",
        icon: Clock,
      },
      {
        id: "dev-mensuel",
        name: "Maintenance Mensuelle",
        type: "mensuel" as const,
        price: 890,
        unit: "€/mois",
        description: "Maintenance et évolutions continues",
        features: [
          "10h de développement incluses",
          "Maintenance corrective",
          "Mises à jour de sécurité",
          "Support prioritaire",
          "Rapport mensuel",
        ],
        popular: true,
        color: "border-orange-500 bg-orange-50",
        icon: Calendar,
      },
      {
        id: "dev-abonnement",
        name: "Partenariat Annuel",
        type: "abonnement" as const,
        price: 8900,
        unit: "€/an (742€/mois)",
        description: "Partenariat technique complet",
        features: [
          "100h de développement/an",
          "Équipe dédiée",
          "Architecture & conseil",
          "Formation équipe",
          "Support 24/7",
          "Refonte annuelle incluse",
        ],
        color: "border-emerald-500 bg-emerald-50",
        icon: CreditCard,
      },
    ],
  },
  ecommerce: {
    title: "E-commerce",
    description: "Solutions de vente en ligne complètes",
    icon: Globe,
    services: [
      {
        id: "ecom-ponctuel",
        name: "Configuration Boutique",
        type: "ponctuel" as const,
        price: 85,
        unit: "€/heure",
        description: "Mise en place de boutique e-commerce",
        features: [
          "Installation Shopify/WooCommerce",
          "Configuration paiements",
          "Personnalisation thème",
          "Import produits",
          "Formation utilisateur",
        ],
        popular: false,
        color: "border-blue-500 bg-blue-50",
        icon: Clock,
      },
      {
        id: "ecom-mensuel",
        name: "Gestion E-commerce",
        type: "mensuel" as const,
        price: 1290,
        unit: "€/mois",
        description: "Gestion complète de votre boutique",
        features: [
          "Gestion catalogue produits",
          "Optimisation SEO",
          "Suivi des performances",
          "Support client",
          "Rapports de ventes",
        ],
        popular: true,
        color: "border-orange-500 bg-orange-50",
        icon: Calendar,
      },
      {
        id: "ecom-abonnement",
        name: "Solution E-commerce Pro",
        type: "abonnement" as const,
        price: 12900,
        unit: "€/an (1075€/mois)",
        description: "Solution e-commerce enterprise",
        features: [
          "Plateforme sur mesure",
          "Intégrations ERP/CRM",
          "Marketing automation",
          "Analytics avancés",
          "Support dédié",
          "Évolutions continues",
        ],
        popular: false,
        color: "border-emerald-500 bg-emerald-50",
        icon: CreditCard,
      },
    ],
  },
  mobile: {
    title: "Applications Mobile",
    description: "Développement d'applications iOS et Android",
    icon: Smartphone,
    services: [
      {
        id: "mobile-ponctuel",
        name: "Développement Mobile",
        type: "ponctuel" as const,
        price: 95,
        unit: "€/heure",
        description: "Développement d'applications mobiles",
        features: [
          "Développement React Native",
          "Interface utilisateur",
          "Intégrations API",
          "Tests sur devices",
          "Publication stores",
        ],
        popular: false,
        color: "border-blue-500 bg-blue-50",
        icon: Clock,
      },
      {
        id: "mobile-mensuel",
        name: "Maintenance Mobile",
        type: "mensuel" as const,
        price: 1490,
        unit: "€/mois",
        description: "Maintenance et évolutions mobile",
        features: [
          "Mises à jour OS",
          "Corrections bugs",
          "Nouvelles fonctionnalités",
          "Optimisation performance",
          "Analytics utilisateurs",
        ],
        popular: false,
        color: "border-orange-500 bg-orange-50",
        icon: Calendar,
      },
      {
        id: "mobile-abonnement",
        name: "Écosystème Mobile",
        type: "abonnement" as const,
        price: 15900,
        unit: "€/an (1325€/mois)",
        description: "Écosystème mobile complet",
        features: [
          "Apps iOS + Android",
          "Backend dédié",
          "Notifications push",
          "Analytics avancés",
          "Support continu",
          "Évolutions majeures",
        ],
        popular: false,
        color: "border-emerald-500 bg-emerald-50",
        icon: CreditCard,
      },
    ],
  },
};

export function ServicesOverview() {
  const [selectedCategory, setSelectedCategory] = useState("developpement");
  const [selectedService, setSelectedService] = useState<ServicePlan | null>(
    null
  );
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderService, setOrderService] = useState<ServicePlan | null>(null);

  const handleServiceSelect = (service: ServicePlan) => {
    setSelectedService(service);
  };

  const handleOrderService = (service: ServicePlan) => {
    setOrderService(service);
    setShowOrderForm(true);
    setSelectedService(null);
  };

  const handleOrderSubmit = (orderData: any) => {
    console.log("Nouvelle commande:", orderData);
    // Ici vous pourriez envoyer les données à votre API
    alert("Commande envoyée avec succès ! Nous vous contacterons sous 24h.");
    setShowOrderForm(false);
    setOrderService(null);
  };

  const getPaymentMethod = (type: string) => {
    switch (type) {
      case "ponctuel":
        return "Facturation après prestation";
      case "mensuel":
        return "Prélèvement mensuel";
      case "abonnement":
        return "Carte de crédit obligatoire - Paiement mensuel";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white p-8 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Code2 className="w-8 h-8" />
              Services de Développement Web
            </h1>
            <p className="text-orange-100 mt-2 text-lg">
              Solutions professionnelles pour entreprises, sociétés et PME
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-orange-100">Développé par</p>
              <p className="font-bold text-xl">ALUFANI</p>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets de catégories */}
      <Tabs
        value={selectedCategory}
        onValueChange={setSelectedCategory}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-3">
          {Object.entries(serviceCategories).map(([key, category]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="flex items-center gap-2"
            >
              <category.icon className="w-4 h-4" />
              {category.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(serviceCategories).map(([key, category]) => (
          <TabsContent
            key={key}
            value={key}
            className="space-y-6"
          >
            {/* Description de la catégorie */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <category.icon className="w-6 h-6 text-orange-500" />
                  {category.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {category.description}
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Grille des services */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {category.services.map((service) => (
                <Card
                  key={service.id}
                  className={`relative cursor-pointer transition-all hover:shadow-lg ${
                    service.color
                  } ${service.popular ? "ring-2 ring-orange-500" : ""}`}
                  onClick={() => handleServiceSelect(service)}
                >
                  {service.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-orange-500 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Populaire
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-2">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                        <service.icon className="w-6 h-6 text-gray-700" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <div className="text-3xl font-bold text-gray-900">
                      {service.price}{" "}
                      <span className="text-lg font-normal text-gray-600">
                        {service.unit}
                      </span>
                    </div>
                    <CardDescription className="text-sm">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-3">
                      <div className="text-xs text-gray-600 bg-white/60 p-2 rounded">
                        <strong>Paiement:</strong>{" "}
                        {getPaymentMethod(service.type)}
                      </div>

                      <Button
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                        onClick={() => handleServiceSelect(service)}
                      >
                        Voir les détails
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Modal de détails du service sélectionné */}
      {selectedService && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <selectedService.icon className="w-6 h-6" />
                {selectedService.name}
              </h2>
              <Button
                variant="ghost"
                onClick={() => setSelectedService(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl font-bold text-orange-500 mb-2">
                  {selectedService.price} €
                </div>
                <div className="text-gray-600">{selectedService.unit}</div>
                <div className="text-sm text-gray-500 mt-2">
                  {selectedService.description}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">
                  Fonctionnalités incluses :
                </h3>
                <ul className="space-y-2">
                  {selectedService.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Modalités de paiement :
                </h4>
                <p className="text-blue-800 text-sm">
                  {getPaymentMethod(selectedService.type)}
                </p>
                {selectedService.type === "abonnement" && (
                  <p className="text-blue-700 text-xs mt-2">
                    * Engagement minimum 12 mois - Résiliation possible avec
                    préavis de 30 jours
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={() => handleOrderService(selectedService)}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Commander maintenant
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Demander un devis
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Section avantages */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            Pourquoi choisir nos services ?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Sécurité Garantie</h3>
              <p className="text-sm text-gray-600">
                Code sécurisé, hébergement fiable et sauvegardes automatiques
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Performance Optimale</h3>
              <p className="text-sm text-gray-600">
                Applications rapides et optimisées pour tous les appareils
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Support Dédié</h3>
              <p className="text-sm text-gray-600">
                Équipe disponible et réactive pour tous vos besoins
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Formulaire de commande */}
      {showOrderForm && orderService && (
        <ServiceOrderForm
          service={{
            serviceId: orderService.id,
            serviceName: orderService.name,
            serviceType: orderService.type,
            price: orderService.price,
            unit: orderService.unit,
          }}
          onClose={() => {
            setShowOrderForm(false);
            setOrderService(null);
          }}
          onSubmit={handleOrderSubmit}
        />
      )}
    </div>
  );
}

export default ServicesOverview;
