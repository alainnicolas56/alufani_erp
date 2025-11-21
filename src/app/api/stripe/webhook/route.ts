import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get("stripe-signature");

    if (!signature) {
      console.error("Signature Stripe manquante");
      return NextResponse.json(
        { error: "Signature manquante" },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      // Vérifier la signature du webhook
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Erreur de vérification du webhook:", err);
      return NextResponse.json(
        { error: "Signature invalide" },
        { status: 400 }
      );
    }

    // Traiter les différents types d'événements
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutSessionCompleted(
          event.data.object as Stripe.Checkout.Session
        );
        break;

      case "payment_intent.succeeded":
        await handlePaymentIntentSucceeded(
          event.data.object as Stripe.PaymentIntent
        );
        break;

      case "payment_intent.payment_failed":
        await handlePaymentIntentFailed(
          event.data.object as Stripe.PaymentIntent
        );
        break;

      case "invoice.payment_succeeded":
        await handleInvoicePaymentSucceeded(
          event.data.object as Stripe.Invoice
        );
        break;

      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;

      case "customer.subscription.created":
        await handleSubscriptionCreated(
          event.data.object as Stripe.Subscription
        );
        break;

      case "customer.subscription.updated":
        await handleSubscriptionUpdated(
          event.data.object as Stripe.Subscription
        );
        break;

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(
          event.data.object as Stripe.Subscription
        );
        break;

      default:
        console.log(`Événement non géré: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Erreur webhook Stripe:", error);
    return NextResponse.json({ error: "Erreur du serveur" }, { status: 500 });
  }
}

// Gestionnaires d'événements

async function handleCheckoutSessionCompleted(
  session: Stripe.Checkout.Session
) {
  console.log("Session de checkout complétée:", session.id);

  try {
    // Récupérer les détails du client
    const customerEmail = session.customer_details?.email;
    const customerName = session.customer_details?.name;
    const amount = session.amount_total ? session.amount_total / 100 : 0;

    if (customerEmail) {
      // Envoyer un email de confirmation
      await sendConfirmationEmail({
        email: customerEmail,
        name: customerName || "Client",
        sessionId: session.id,
        amount: amount,
        currency: session.currency || "eur",
        metadata: session.metadata,
      });

      console.log(`Email de confirmation envoyé à ${customerEmail}`);
    }

    // Sauvegarder la commande dans la base de données
    await saveOrderToDatabase(session);
  } catch (error) {
    console.error("Erreur lors du traitement de la session complétée:", error);
  }
}

async function handlePaymentIntentSucceeded(
  paymentIntent: Stripe.PaymentIntent
) {
  console.log("Paiement réussi:", paymentIntent.id);

  try {
    // Mettre à jour le statut de la commande
    await updateOrderStatus(paymentIntent.id, "paid");

    // Envoyer une notification interne
    await sendInternalNotification({
      type: "payment_success",
      paymentIntentId: paymentIntent.id,
      amount: paymentIntent.amount / 100,
      currency: paymentIntent.currency,
      metadata: paymentIntent.metadata,
    });
  } catch (error) {
    console.error("Erreur lors du traitement du paiement réussi:", error);
  }
}

async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  console.log("Échec du paiement:", paymentIntent.id);

  try {
    // Mettre à jour le statut de la commande
    await updateOrderStatus(paymentIntent.id, "failed");

    // Envoyer une notification d'échec si on a l'email du client
    const customer = paymentIntent.customer;
    if (customer && typeof customer === "string") {
      const customerData = await stripe.customers.retrieve(customer);
      if ("email" in customerData && customerData.email) {
        await sendPaymentFailedEmail({
          email: customerData.email,
          paymentIntentId: paymentIntent.id,
          amount: paymentIntent.amount / 100,
          currency: paymentIntent.currency,
        });
      }
    }
  } catch (error) {
    console.error("Erreur lors du traitement de l'échec de paiement:", error);
  }
}

async function handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
  console.log("Paiement de facture réussi:", invoice.id);

  try {
    // Traitement pour les abonnements
    if ((invoice as any).subscription) {
      await updateSubscriptionStatus((invoice as any).subscription as string, "active");
    }
  } catch (error) {
    console.error("Erreur lors du traitement du paiement de facture:", error);
  }
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log("Échec du paiement de facture:", invoice.id);

  try {
    // Notifier l'échec de paiement d'abonnement
    if (invoice.customer_email) {
      await sendSubscriptionPaymentFailedEmail({
        email: invoice.customer_email,
        invoiceId: invoice.id ?? "unknown_invoice_id",
        amount: invoice.amount_due / 100,
        currency: invoice.currency,
      });
    }
  } catch (error) {
    console.error(
      "Erreur lors du traitement de l'échec de paiement de facture:",
      error
    );
  }
}

async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  console.log("Abonnement créé:", subscription.id);

  try {
    // Enregistrer l'abonnement dans la base de données
    await saveSubscriptionToDatabase(subscription);
  } catch (error) {
    console.error("Erreur lors de la création d'abonnement:", error);
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  console.log("Abonnement mis à jour:", subscription.id);

  try {
    // Mettre à jour l'abonnement dans la base de données
    await updateSubscriptionInDatabase(subscription);
  } catch (error) {
    console.error("Erreur lors de la mise à jour d'abonnement:", error);
  }
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log("Abonnement supprimé:", subscription.id);

  try {
    // Marquer l'abonnement comme annulé
    await updateSubscriptionStatus(subscription.id, "cancelled");
  } catch (error) {
    console.error("Erreur lors de la suppression d'abonnement:", error);
  }
}

// Fonctions utilitaires (à implémenter selon votre infrastructure)

async function sendConfirmationEmail(data: {
  email: string;
  name: string;
  sessionId: string;
  amount: number;
  currency: string;
  metadata: Stripe.Metadata | null;
}) {
  // Implémentation de l'envoi d'email
  // Vous pouvez utiliser SendGrid, Nodemailer, etc.
  console.log("Envoi email de confirmation à:", data.email);
}

async function sendPaymentFailedEmail(data: {
  email: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
}) {
  console.log("Envoi email d'échec de paiement à:", data.email);
}

async function sendSubscriptionPaymentFailedEmail(data: {
  email: string;
  invoiceId: string;
  amount: number;
  currency: string;
}) {
  console.log("Envoi email d'échec de paiement d'abonnement à:", data.email);
}

async function sendInternalNotification(data: {
  type: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  metadata: Stripe.Metadata | null;
}) {
  console.log("Notification interne:", data.type);
}

async function saveOrderToDatabase(session: Stripe.Checkout.Session) {
  // Sauvegarder la commande dans votre base de données
  console.log("Sauvegarde commande:", session.id);
}

async function updateOrderStatus(paymentIntentId: string, status: string) {
  // Mettre à jour le statut dans la base de données
  console.log("Mise à jour statut commande:", paymentIntentId, status);
}

async function saveSubscriptionToDatabase(subscription: Stripe.Subscription) {
  // Sauvegarder l'abonnement dans la base de données
  console.log("Sauvegarde abonnement:", subscription.id);
}

async function updateSubscriptionInDatabase(subscription: Stripe.Subscription) {
  // Mettre à jour l'abonnement dans la base de données
  console.log("Mise à jour abonnement:", subscription.id);
}

async function updateSubscriptionStatus(
  subscriptionId: string,
  status: string
) {
  // Mettre à jour le statut de l'abonnement
  console.log("Mise à jour statut abonnement:", subscriptionId, status);
}
