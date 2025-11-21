import { loadStripe } from "@stripe/stripe-js";

// Clé publique Stripe (à remplacer par votre vraie clé)
const stripePublishableKey =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
  "pk_test_votre_cle_publique_stripe";

// Initialisation de Stripe
export const stripePromise = loadStripe(stripePublishableKey);

// Types pour Stripe
export interface PaymentData {
  amount: number;
  currency: string;
  description: string;
  customerEmail: string;
  customerName: string;
  serviceId: string;
  isSubscription?: boolean;
}

// Configuration des services Stripe
export const STRIPE_CONFIG = {
  // Prix IDs pour les abonnements (à créer dans Stripe Dashboard)
  SUBSCRIPTION_PRICES: {
    "dev-abonnement": "price_dev_annual", // À remplacer par vos vrais Price IDs
    "ecom-abonnement": "price_ecom_annual",
    "mobile-abonnement": "price_mobile_annual",
  },

  // Configuration générale
  currency: "eur",
  allowedPaymentMethods: ["card"],

  // Métadonnées par défaut
  defaultMetadata: {
    source: "erp_alufani",
    version: "1.0.0",
  },
};

// Fonction pour créer une session de paiement
export async function createStripeSession(paymentData: PaymentData) {
  try {
    const response = await fetch("/api/stripe/create-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la création de la session de paiement");
    }

    const session = await response.json();
    return session;
  } catch (error) {
    console.error("Erreur Stripe:", error);
    throw error;
  }
}

// Fonction pour créer un abonnement
export async function createStripeSubscription(subscriptionData: any) {
  try {
    const response = await fetch("/api/stripe/create-subscription", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(subscriptionData),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la création de l'abonnement");
    }

    const subscription = await response.json();
    return subscription;
  } catch (error) {
    console.error("Erreur abonnement Stripe:", error);
    throw error;
  }
}

// Utilitaires de formatage
export const formatAmount = (amount: number): string => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
};

export const getServicePrice = (serviceType: string, basePrice: number) => {
  switch (serviceType) {
    case "ponctuel":
      return basePrice; // Prix à l'heure
    case "mensuel":
      return basePrice; // Prix mensuel
    case "abonnement":
      return Math.round(basePrice / 12); // Prix mensuel pour abonnement annuel
    default:
      return basePrice;
  }
};
