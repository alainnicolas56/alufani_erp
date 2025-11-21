import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-07-30.basil",
});

export async function POST(request: NextRequest) {
  try {
    const { priceId, customerEmail, customerName, serviceId, companyName } =
      await request.json();

    if (!priceId || !customerEmail || !serviceId) {
      return NextResponse.json(
        { error: "Données manquantes pour créer l'abonnement" },
        { status: 400 }
      );
    }

    // Créer ou récupérer le client Stripe
    let customer;
    const existingCustomers = await stripe.customers.list({
      email: customerEmail,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await stripe.customers.create({
        email: customerEmail,
        name: customerName,
        metadata: {
          companyName: companyName || "",
          serviceId,
          source: "erp_alufani",
        },
      });
    }

    // Créer une session de checkout pour l'abonnement
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/services/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/services?canceled=true`,
      metadata: {
        serviceId,
        customerName,
        companyName: companyName || "",
        source: "erp_alufani",
      },
      subscription_data: {
        metadata: {
          serviceId,
          customerName,
          companyName: companyName || "",
          source: "erp_alufani",
        },
      },
    });

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
      customerId: customer.id,
    });
  } catch (error) {
    console.error("Erreur création abonnement Stripe:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
