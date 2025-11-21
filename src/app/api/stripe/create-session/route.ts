import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialisation de Stripe avec la clé secrète
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-07-30.basil",
});

export async function POST(request: NextRequest) {
  try {
    const {
      amount,
      currency = "eur",
      description,
      customerEmail,
      customerName,
      serviceId,
      isSubscription = false,
    } = await request.json();

    // Validation des données
    if (!amount || !customerEmail || !serviceId) {
      return NextResponse.json(
        { error: "Données manquantes pour créer la session" },
        { status: 400 }
      );
    }

    // Configuration de la session Stripe
    const sessionConfig: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: description || "Service ALUFANI",
              description: `Service ${serviceId}`,
            },
            unit_amount: Math.round(amount * 100), // Stripe utilise les centimes
          },
          quantity: 1,
        },
      ],
      mode: isSubscription ? "subscription" : "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/services/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/services?canceled=true`,
      customer_email: customerEmail,
      metadata: {
        serviceId,
        customerName,
        source: "erp_alufani",
      },
    };

    // Création de la session
    const session = await stripe.checkout.sessions.create(sessionConfig);

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Erreur création session Stripe:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
