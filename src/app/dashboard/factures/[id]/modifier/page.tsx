import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FactureModifier from "@/components/factures/FactureModifier";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface PageProps {
  params: { id: string };
}

export default async function FactureModifierPage({ params }: PageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <FactureModifier factureId={params.id} />
    </DashboardLayout>
  );
}
