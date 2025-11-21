"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle, ArrowLeft, RefreshCw, Mail } from "lucide-react";
import { toast } from "react-hot-toast";

export default function PaymentCancelPage() {
  const router = useRouter();

  useEffect(() => {
    // Afficher une notification d'annulation
    toast.error("Paiement annulé", {
      duration: 4000,
      icon: "❌",
    });
  }, []);

  const handleReturnToServices = () => {
    router.push("/dashboard/services");
  };

  const handleRetryPayment = () => {
    router.push("/dashboard/services");
    toast("Sélectionnez votre service pour réessayer le paiement", {
      icon: "💡",
      duration: 4000,
    });
  };

  const handleReturnToDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* En-tête d'annulation */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <XCircle className="h-16 w-16 text-red-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Paiement Annulé
            </h1>
            <p className="text-gray-600">
              Votre paiement a été annulé. Aucun montant n'a été débité.
            </p>
          </div>

          {/* Informations sur l'annulation */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                Transaction annulée
              </CardTitle>
              <CardDescription>
                Aucune transaction n'a été effectuée
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-medium text-red-900 mb-2">
                    Que s'est-il passé ?
                  </h4>
                  <ul className="text-sm text-red-800 space-y-1">
                    <li>• Vous avez annulé le processus de paiement</li>
                    <li>• Aucun montant n'a été débité de votre compte</li>
                    <li>• Votre commande n'a pas été confirmée</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Que pouvez-vous faire maintenant ?
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>
                      • Retourner aux services pour choisir une autre option
                    </li>
                    <li>• Réessayer le paiement avec la même commande</li>
                    <li>
                      • Contacter notre support si vous rencontrez des
                      difficultés
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Raisons courantes d'annulation */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Problèmes fréquents</CardTitle>
              <CardDescription>
                Voici les raisons les plus courantes d'annulation de paiement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-sm font-medium mt-0.5">
                    !
                  </div>
                  <div>
                    <p className="font-medium">
                      Informations de carte incorrectes
                    </p>
                    <p className="text-sm text-gray-600">
                      Vérifiez le numéro de carte, la date d'expiration et le
                      code CVV.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-sm font-medium mt-0.5">
                    !
                  </div>
                  <div>
                    <p className="font-medium">Fonds insuffisants</p>
                    <p className="text-sm text-gray-600">
                      Assurez-vous d'avoir suffisamment de fonds sur votre
                      compte.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-sm font-medium mt-0.5">
                    !
                  </div>
                  <div>
                    <p className="font-medium">Restrictions bancaires</p>
                    <p className="text-sm text-gray-600">
                      Votre banque peut avoir bloqué la transaction.
                      Contactez-la si nécessaire.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-sm font-medium mt-0.5">
                    !
                  </div>
                  <div>
                    <p className="font-medium">Problème technique temporaire</p>
                    <p className="text-sm text-gray-600">
                      Les problèmes techniques sont rares mais peuvent arriver.
                      Réessayez dans quelques minutes.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleRetryPayment}
                className="flex-1 bg-orange-500 hover:bg-orange-600"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Réessayer le paiement
              </Button>
              <Button
                onClick={handleReturnToServices}
                variant="outline"
                className="flex-1"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux services
              </Button>
            </div>

            <Button
              onClick={handleReturnToDashboard}
              variant="ghost"
              className="w-full"
            >
              Retour au tableau de bord
            </Button>
          </div>

          {/* Support */}
          <div className="mt-8 text-center">
            <div className="bg-gray-100 rounded-lg p-4">
              <Mail className="h-6 w-6 text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                <strong>Besoin d'aide avec votre paiement ?</strong>
              </p>
              <p className="text-sm text-gray-600">
                Notre équipe support est disponible pour vous aider :{" "}
                <a
                  href="mailto:support@alufani.com"
                  className="text-orange-600 hover:underline"
                >
                  support@alufani.com
                </a>
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Temps de réponse moyen : 2 heures pendant les heures ouvrables
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
