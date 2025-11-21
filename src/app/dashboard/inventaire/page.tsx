import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import InventaireOverview from "@/components/inventaire/InventaireOverview";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function InventairePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <InventaireOverview />
    </DashboardLayout>
  );
}
