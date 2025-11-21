import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FactureDetail from "@/components/factures/FactureDetail";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface PageProps {
  params: { id: string };
}

export default async function FactureDetailPage({ params }: PageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <FactureDetail factureId={params.id} />
    </DashboardLayout>
  );
}
