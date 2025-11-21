import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { StripeIntegrationStatus } from "@/components/stripe/StripeIntegrationStatus";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function StripeIntegrationPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Intégration Stripe
          </h1>
          <p className="text-gray-600">
            Gestion des paiements et des abonnements pour ALUFANI ERP
          </p>
        </div>
        <StripeIntegrationStatus />
      </div>
    </DashboardLayout>
  );
}
