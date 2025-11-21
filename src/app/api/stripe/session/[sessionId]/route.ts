import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

export async function GET(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID manquant" },
        { status: 400 }
      );
    }

    // Récupérer les détails de la session Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["customer", "payment_intent", "subscription"],
    });

    // Vérifier que la session est bien payée
    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "Paiement non confirmé" },
        { status: 400 }
      );
    }

    // Retourner les informations pertinentes
    const sessionData = {
      id: session.id,
      amount_total: session.amount_total,
      currency: session.currency,
      payment_status: session.payment_status,
      customer_details: session.customer_details,
      created: session.created,
      metadata: session.metadata,
      subscription_id: session.subscription,
      payment_intent_id: session.payment_intent,
    };

    return NextResponse.json(sessionData);
  } catch (error) {
    console.error("Erreur lors de la récupération de la session:", error);

    return NextResponse.json(
      { error: "Erreur lors de la récupération des détails du paiement" },
      { status: 500 }
    );
  }
}
