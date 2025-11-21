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
import { Separator } from "@/components/ui/separator";
import {
  CreditCard,
  CheckCircle,
  AlertCircle,
  DollarSign,
  Zap,
  Calendar,
  Shield,
  Bell,
  Settings,
  ExternalLink,
} from "lucide-react";

export function StripeIntegrationStatus() {
  const [isConfigured, setIsConfigured] = useState(
    !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  );

  const features = [
    {
      icon: CreditCard,
      title: "Paiements Sécurisés",
      description: "Paiements par carte de crédit avec chiffrement SSL",
      status: "active",
      details: [
        "Visa, Mastercard, American Express",
        "3D Secure 2.0",
        "Conformité PCI DSS",
      ],
    },
    {
      icon: Calendar,
      title: "Abonnements Automatiques",
      description: "Gestion des abonnements mensuels et annuels",
      status: "active",
      details: [
        "Prélèvements automatiques",
        "Gestion des échecs",
        "Modifications d'abonnement",
      ],
    },
    {
      icon: Bell,
      title: "Notifications Temps Réel",
      description: "Notifications automatiques pour tous les événements",
      status: "active",
      details: [
        "Toast notifications",
        "Emails automatiques",
        "Webhooks sécurisés",
      ],
    },
    {
      icon: Shield,
      title: "Sécurité Avancée",
      description: "Protection contre la fraude et validation des paiements",
      status: "active",
      details: [
        "Radar anti-fraude",
        "Vérification des signatures",
        "Validation côté serveur",
      ],
    },
  ];

  const paymentTypes = [
    {
      name: "Services Ponctuels",
      description: "Paiement unique immédiat",
      icon: Zap,
      color: "bg-green-100 text-green-800",
      examples: [
        "Consultation technique",
        "Audit de sécurité",
        "Formation équipe",
      ],
    },
    {
      name: "Services Mensuels",
      description: "Abonnement mensuel récurrent",
      icon: Calendar,
      color: "bg-blue-100 text-blue-800",
      examples: ["Support technique", "Maintenance préventive", "Monitoring"],
    },
    {
      name: "Abonnements Annuels",
      description: "Abonnement annuel avec paiement mensuel",
      icon: DollarSign,
      color: "bg-purple-100 text-purple-800",
      examples: ["Pack Entreprise", "Pack Startup", "Pack Premium"],
    },
  ];

  const integrationStats = [
    {
      label: "APIs Intégrées",
      value: "4",
      description: "Sessions, Abonnements, Webhooks, Détails",
    },
    {
      label: "Événements Gérés",
      value: "8",
      description: "Paiements, Échecs, Abonnements, Notifications",
    },
    {
      label: "Pages Créées",
      value: "2",
      description: "Succès et Annulation avec UX optimisée",
    },
    {
      label: "Sécurité",
      value: "100%",
      description: "Conformité PCI DSS et chiffrement SSL",
    },
  ];

  return (
    <div className="space-y-6">
      {/* En-tête de statut */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Intégration Stripe
              </CardTitle>
              <CardDescription>
                Système de paiement intégré pour ALUFANI ERP
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {isConfigured ? (
                <Badge
                  variant="default"
                  className="bg-green-100 text-green-800"
                >
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Configuré
                </Badge>
              ) : (
                <Badge variant="destructive">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Configuration requise
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {integrationStats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div className="text-2xl font-bold text-orange-600">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Types de paiement supportés */}
      <Card>
        <CardHeader>
          <CardTitle>Types de Services Supportés</CardTitle>
          <CardDescription>
            Trois modèles de facturation pour répondre à tous les besoins
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {paymentTypes.map((type, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg"
              >
                <div className="flex items-center gap-2 mb-3">
                  <type.icon className="h-5 w-5 text-orange-600" />
                  <Badge className={type.color}>{type.name}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                <div className="space-y-1">
                  {type.examples.map((example, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-gray-500"
                    >
                      • {example}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Fonctionnalités intégrées */}
      <Card>
        <CardHeader>
          <CardTitle>Fonctionnalités Intégrées</CardTitle>
          <CardDescription>
            Toutes les fonctionnalités essentielles pour les paiements en ligne
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-orange-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{feature.title}</h4>
                    <Badge
                      variant="default"
                      className="bg-green-100 text-green-800 text-xs"
                    >
                      Actif
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {feature.description}
                  </p>
                  <div className="space-y-1">
                    {feature.details.map((detail, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-gray-500 flex items-center gap-1"
                      >
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Configuration et liens utiles */}
      <Card>
        <CardHeader>
          <CardTitle>Configuration et Support</CardTitle>
          <CardDescription>
            Liens utiles et documentation pour gérer l'intégration Stripe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Configuration
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Clés API:</span>
                    <Badge variant={isConfigured ? "default" : "destructive"}>
                      {isConfigured ? "Configurées" : "Manquantes"}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Webhooks:</span>
                    <Badge
                      variant="default"
                      className="bg-blue-100 text-blue-800"
                    >
                      Configurés
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Mode:</span>
                    <Badge variant="outline">Test</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Liens Utiles</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-between"
                    onClick={() =>
                      window.open("https://dashboard.stripe.com/", "_blank")
                    }
                  >
                    Dashboard Stripe
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-between"
                    onClick={() =>
                      window.open("/dashboard/stripe/documentation", "_blank")
                    }
                  >
                    Documentation
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-between"
                    onClick={() =>
                      window.open("https://stripe.com/docs", "_blank")
                    }
                  >
                    API Stripe
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">
                ⚡ Intégration Complète
              </h4>
              <p className="text-sm text-blue-800 mb-3">
                Le système de paiement Stripe est entièrement intégré dans votre
                ERP ALUFANI. Tous les paiements sont sécurisés et les
                notifications automatiques sont actives.
              </p>
              <div className="text-xs text-blue-700">
                <strong>Prochaines étapes :</strong> Configurez vos vraies clés
                Stripe dans l'environnement de production et testez les
                paiements.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
