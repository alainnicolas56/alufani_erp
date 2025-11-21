"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Copy, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function StripeDocumentationPage() {
  const [copied, setCopied] = useState<string>("");

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      toast.success(`${label} copié dans le presse-papier`);
      setTimeout(() => setCopied(""), 2000);
    } catch (error) {
      toast.error("Erreur lors de la copie");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white p-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                asChild
              >
                <Link href="/dashboard/stripe">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour à Stripe
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Documentation Stripe</h1>
                <p className="text-purple-100">
                  Guide complet d'intégration et de configuration
                </p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open("https://stripe.com/docs", "_blank")}
                className="text-white hover:bg-white/20"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                API Stripe
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="space-y-6">
          {/* Vue d'ensemble */}
          <Card className="border-purple-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-blue-50">
              <CardTitle className="text-purple-800">Vue d'ensemble</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 mb-4">
                Cette intégration Stripe permet de gérer les paiements pour
                trois types de services :
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-800">Ponctuel</h3>
                  <p className="text-sm text-green-600">
                    Paiement unique immédiat
                  </p>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-800">Mensuel</h3>
                  <p className="text-sm text-blue-600">
                    Abonnement mensuel avec paiement récurrent
                  </p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <h3 className="font-semibold text-purple-800">Abonnement</h3>
                  <p className="text-sm text-purple-600">
                    Abonnement annuel avec paiement mensuel automatique
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuration Stripe */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-50">
              <CardTitle className="text-blue-800">
                Configuration Stripe
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">
                  1. Création du compte Stripe
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>
                    Allez sur{" "}
                    <Button
                      variant="link"
                      className="p-0 h-auto text-blue-600"
                      onClick={() =>
                        window.open("https://dashboard.stripe.com/", "_blank")
                      }
                    >
                      https://dashboard.stripe.com/
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </Button>
                  </li>
                  <li>Créez un compte ou connectez-vous</li>
                  <li>Activez le mode test pour le développement</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">
                  2. Récupération des clés API
                </h3>
                <div className="space-y-3">
                  <p className="text-gray-700">
                    Dans le dashboard Stripe, allez dans Développeurs → Clés API
                    :
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm">
                        STRIPE_SECRET_KEY
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          copyToClipboard("sk_test_...", "Clé secrète")
                        }
                      >
                        {copied === "Clé secrète" ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm">
                        NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          copyToClipboard("pk_test_...", "Clé publique")
                        }
                      >
                        {copied === "Clé publique" ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">
                  3. Configuration du fichier .env.local
                </h3>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span># Configuration Stripe</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        copyToClipboard(
                          `# Configuration Stripe
STRIPE_SECRET_KEY=sk_test_votre_cle_secrete
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
STRIPE_WEBHOOK_SECRET=whsec_votre_webhook_secret`,
                          "Configuration .env"
                        )
                      }
                      className="text-white hover:bg-gray-800"
                    >
                      {copied === "Configuration .env" ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                  <div>STRIPE_SECRET_KEY=sk_test_votre_cle_secrete</div>
                  <div>
                    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
                  </div>
                  <div>STRIPE_WEBHOOK_SECRET=whsec_votre_webhook_secret</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Types de services */}
          <Card className="border-indigo-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-50">
              <CardTitle className="text-indigo-800">
                Types de services disponibles
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-green-800 mb-3">
                    Services Ponctuels
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <div className="font-medium">Consultation technique</div>
                      <div className="text-sm text-green-600">
                        Expertise ponctuelle
                      </div>
                    </div>
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <div className="font-medium">Audit de sécurité</div>
                      <div className="text-sm text-green-600">
                        Analyse complète
                      </div>
                    </div>
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <div className="font-medium">Formation équipe</div>
                      <div className="text-sm text-green-600">
                        Sessions sur mesure
                      </div>
                    </div>
                    <div className="bg-green-50 p-3 rounded border border-green-200">
                      <div className="font-medium">
                        Développement spécifique
                      </div>
                      <div className="text-sm text-green-600">
                        Projets personnalisés
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">
                    Services Mensuels
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <div className="font-medium">Support technique</div>
                      <div className="text-sm text-blue-600">
                        Assistance continue
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <div className="font-medium">Maintenance préventive</div>
                      <div className="text-sm text-blue-600">
                        Surveillance systèmes
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <div className="font-medium">Monitoring</div>
                      <div className="text-sm text-blue-600">
                        Alertes temps réel
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <div className="font-medium">Sauvegarde cloud</div>
                      <div className="text-sm text-blue-600">
                        Protection données
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-purple-800 mb-3">
                    Abonnements Annuels
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="bg-purple-50 p-3 rounded border border-purple-200">
                      <div className="font-medium">License ERP complète</div>
                      <div className="text-sm text-purple-600">Accès total</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded border border-purple-200">
                      <div className="font-medium">Support premium</div>
                      <div className="text-sm text-purple-600">
                        Priorité maximale
                      </div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded border border-purple-200">
                      <div className="font-medium">Formations illimitées</div>
                      <div className="text-sm text-purple-600">
                        Sessions équipe
                      </div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded border border-purple-200">
                      <div className="font-medium">
                        Mises à jour prioritaires
                      </div>
                      <div className="text-sm text-purple-600">
                        Nouvelles fonctionnalités
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Webhooks */}
          <Card className="border-yellow-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-yellow-100 to-orange-50">
              <CardTitle className="text-yellow-800">
                Configuration des Webhooks
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <p className="text-gray-700">
                  Les webhooks permettent de recevoir des notifications en temps
                  réel pour les événements Stripe :
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="font-semibold mb-2">URL de webhook :</div>
                  <div className="flex items-center justify-between bg-white p-2 rounded border">
                    <code className="text-sm">
                      https://votre-domaine.com/api/webhooks/stripe
                    </code>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyToClipboard(
                          "https://votre-domaine.com/api/webhooks/stripe",
                          "URL webhook"
                        )
                      }
                    >
                      {copied === "URL webhook" ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="bg-green-50 p-3 rounded border border-green-200">
                    <div className="font-medium">payment_intent.succeeded</div>
                    <div className="text-sm text-green-600">
                      Paiement confirmé
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded border border-blue-200">
                    <div className="font-medium">invoice.payment_succeeded</div>
                    <div className="text-sm text-blue-600">
                      Abonnement renouvelé
                    </div>
                  </div>
                  <div className="bg-red-50 p-3 rounded border border-red-200">
                    <div className="font-medium">
                      payment_intent.payment_failed
                    </div>
                    <div className="text-sm text-red-600">
                      Échec de paiement
                    </div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded border border-purple-200">
                    <div className="font-medium">
                      customer.subscription.updated
                    </div>
                    <div className="text-sm text-purple-600">
                      Abonnement modifié
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Liens utiles */}
          <Card className="border-gray-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-gray-100 to-gray-50">
              <CardTitle className="text-gray-800">Liens utiles</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid gap-3 md:grid-cols-2">
                <Button
                  variant="outline"
                  className="justify-between"
                  onClick={() =>
                    window.open("https://dashboard.stripe.com/", "_blank")
                  }
                >
                  Dashboard Stripe
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="justify-between"
                  onClick={() =>
                    window.open("https://stripe.com/docs", "_blank")
                  }
                >
                  Documentation officielle
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="justify-between"
                  onClick={() =>
                    window.open("https://stripe.com/docs/webhooks", "_blank")
                  }
                >
                  Guide Webhooks
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="justify-between"
                  onClick={() =>
                    window.open("https://stripe.com/docs/testing", "_blank")
                  }
                >
                  Cartes de test
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
