"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowLeft, Download, Mail } from "lucide-react";
import { toast } from "react-hot-toast";

export default function PaymentSuccessPage() {
  const [sessionDetails, setSessionDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (sessionId) {
      // Récupérer les détails de la session de paiement
      fetchSessionDetails(sessionId);
      // Afficher une notification de succès
      toast.success("Paiement effectué avec succès !", {
        duration: 5000,
        icon: "🎉",
      });
    } else {
      setLoading(false);
    }
  }, [sessionId]);

  const fetchSessionDetails = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/stripe/session/${sessionId}`);
      if (response.ok) {
        const data = await response.json();
        setSessionDetails(data);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des détails:", error);
      toast.error("Erreur lors de la récupération des détails du paiement");
    } finally {
      setLoading(false);
    }
  };

  const handleReturnToDashboard = () => {
    router.push("/dashboard");
  };

  const handleReturnToServices = () => {
    router.push("/dashboard/services");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Erreur</CardTitle>
            <CardDescription>
              Aucune information de paiement trouvée.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleReturnToDashboard}
              className="w-full"
            >
              Retour au tableau de bord
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* En-tête de succès */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Paiement Confirmé !
            </h1>
            <p className="text-gray-600">
              Votre commande a été traitée avec succès.
            </p>
          </div>

          {/* Détails de la commande */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Détails de votre commande
              </CardTitle>
              <CardDescription>
                Un email de confirmation vous a été envoyé
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sessionDetails ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-gray-900">
                        Numéro de commande
                      </p>
                      <p className="text-gray-600">
                        {sessionId.slice(-8).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Montant payé</p>
                      <p className="text-gray-600">
                        {sessionDetails.amount_total
                          ? (sessionDetails.amount_total / 100).toFixed(2)
                          : "N/A"}{" "}
                        €
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        Mode de paiement
                      </p>
                      <p className="text-gray-600">Carte de crédit</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Statut</p>
                      <Badge
                        variant="default"
                        className="bg-green-100 text-green-800"
                      >
                        Payé
                      </Badge>
                    </div>
                  </div>

                  {sessionDetails.customer_details && (
                    <div className="border-t pt-4">
                      <p className="font-medium text-gray-900 mb-2">
                        Informations client
                      </p>
                      <div className="text-sm text-gray-600">
                        <p>Email : {sessionDetails.customer_details.email}</p>
                        {sessionDetails.customer_details.name && (
                          <p>Nom : {sessionDetails.customer_details.name}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-600">Chargement des détails...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Étapes suivantes */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Prochaines étapes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-sm font-medium mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Confirmation par email</p>
                    <p className="text-sm text-gray-600">
                      Vous recevrez un email de confirmation avec tous les
                      détails de votre commande.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-sm font-medium mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Contact de notre équipe</p>
                    <p className="text-sm text-gray-600">
                      Notre équipe vous contactera sous 24h pour planifier le
                      démarrage de votre projet.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-sm font-medium mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Suivi de projet</p>
                    <p className="text-sm text-gray-600">
                      Accédez à votre espace client pour suivre l'avancement de
                      votre projet.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleReturnToServices}
              variant="outline"
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux services
            </Button>
            <Button
              onClick={handleReturnToDashboard}
              className="flex-1 bg-orange-500 hover:bg-orange-600"
            >
              Aller au tableau de bord
            </Button>
          </div>

          {/* Support */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Besoin d'aide ? Contactez notre support :{" "}
              <a
                href="mailto:support@alufani.com"
                className="text-orange-600 hover:underline"
              >
                support@alufani.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
