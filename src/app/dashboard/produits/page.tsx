import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ProduitsOverview from "@/components/produits/ProduitsOverview";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ProduitsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <ProduitsOverview />
    </DashboardLayout>
  );
}
