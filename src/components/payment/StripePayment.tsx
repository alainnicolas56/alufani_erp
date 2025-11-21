"use client";

import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, Shield, Check } from "lucide-react";
import toast from "react-hot-toast";

interface StripePaymentProps {
  serviceId: string;
  serviceName: string;
  serviceType: "ponctuel" | "mensuel" | "abonnement";
  amount: number;
  customerData: {
    name: string;
    email: string;
    companyName: string;
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function StripePayment({
  serviceId,
  serviceName,
  serviceType,
  amount,
  customerData,
  onSuccess,
  onCancel,
}: StripePaymentProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);

    try {
      const stripe = await loadStripe(
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
      );

      if (!stripe) {
        throw new Error("Erreur lors du chargement de Stripe");
      }

      // Afficher notification de démarrage
      const paymentToast = toast.loading("Préparation du paiement...", {
        duration: Infinity,
      });

      let response;

      if (serviceType === "abonnement") {
        // Pour les abonnements, utiliser l'API de création d'abonnement
        response = await fetch("/api/stripe/create-subscription", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            priceId: getPriceId(serviceId),
            customerEmail: customerData.email,
            customerName: customerData.name,
            companyName: customerData.companyName,
            serviceId,
          }),
        });
      } else {
        // Pour les paiements uniques
        response = await fetch("/api/stripe/create-session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: serviceType === "mensuel" ? amount : amount, // Gérer différents montants
            currency: "eur",
            description: serviceName,
            customerEmail: customerData.email,
            customerName: customerData.name,
            serviceId,
            isSubscription: serviceType === "mensuel",
          }),
        });
      }

      if (!response.ok) {
        throw new Error("Erreur lors de la création de la session de paiement");
      }

      const session = await response.json();

      // Mettre à jour la notification
      toast.dismiss(paymentToast);
      toast.loading("Redirection vers le paiement...", {
        duration: 2000,
      });

      // Redirection vers Stripe Checkout
      const { error } = await stripe.redirectToCheckout({
        sessionId: session.sessionId,
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      console.error("Erreur de paiement:", error);
      toast.error("Erreur lors du paiement. Veuillez réessayer.", {
        duration: 5000,
      });
      setIsLoading(false);
    }
  };

  const getPriceId = (serviceId: string): string => {
    // Mapping des services vers les Price IDs Stripe
    // Ces IDs doivent être créés dans votre dashboard Stripe
    const priceMapping: { [key: string]: string } = {
      "dev-abonnement": "price_dev_annual",
      "ecom-abonnement": "price_ecom_annual",
      "mobile-abonnement": "price_mobile_annual",
    };

    return priceMapping[serviceId] || "price_default";
  };

  const getPaymentDescription = () => {
    switch (serviceType) {
      case "ponctuel":
        return `Paiement unique de ${amount}€`;
      case "mensuel":
        return `Abonnement mensuel de ${amount}€/mois`;
      case "abonnement":
        return `Abonnement annuel - ${Math.round(amount / 12)}€/mois`;
      default:
        return `Paiement de ${amount}€`;
    }
  };

  const getSecurityFeatures = () => (
    <div className="space-y-2 text-sm text-gray-600">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-green-500" />
        <span>Paiement sécurisé par Stripe</span>
      </div>
      <div className="flex items-center gap-2">
        <Check className="w-4 h-4 text-green-500" />
        <span>Chiffrement SSL 256-bit</span>
      </div>
      <div className="flex items-center gap-2">
        <Check className="w-4 h-4 text-green-500" />
        <span>Conformité PCI DSS</span>
      </div>
      <div className="flex items-center gap-2">
        <Check className="w-4 h-4 text-green-500" />
        <span>Aucune donnée de carte stockée</span>
      </div>
    </div>
  );

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <CreditCard className="w-5 h-5" />
          Paiement Sécurisé
        </CardTitle>
        <CardDescription>{serviceName}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Résumé du paiement */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Service :</span>
            <span>{serviceName}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Client :</span>
            <span>{customerData.companyName}</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium">Montant :</span>
            <span className="text-lg font-bold text-blue-600">
              {getPaymentDescription()}
            </span>
          </div>

          {serviceType === "abonnement" && (
            <div className="border-t border-blue-300 pt-2">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-xs"
                >
                  Prélèvement automatique
                </Badge>
                <span className="text-xs text-blue-700">
                  Résiliable à tout moment
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Informations de sécurité */}
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-medium text-green-900 mb-3">Sécurité Garantie</h4>
          {getSecurityFeatures()}
        </div>

        {/* Bouton de paiement */}
        <div className="space-y-3">
          <Button
            onClick={handlePayment}
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Traitement...
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                Procéder au paiement
              </>
            )}
          </Button>

          {onCancel && (
            <Button
              onClick={onCancel}
              variant="outline"
              className="w-full"
              disabled={isLoading}
            >
              Annuler
            </Button>
          )}
        </div>

        {/* Mentions légales */}
        <div className="text-xs text-gray-500 text-center space-y-1">
          <p>En cliquant sur "Procéder au paiement", vous acceptez nos</p>
          <p>
            <a
              href="#"
              className="underline hover:text-gray-700"
            >
              conditions générales
            </a>{" "}
            et notre
            <a
              href="#"
              className="underline hover:text-gray-700 ml-1"
            >
              politique de confidentialité
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default StripePayment;
