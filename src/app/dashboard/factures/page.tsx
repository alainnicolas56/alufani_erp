import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import FacturesOverview from "@/components/factures/FacturesOverview";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function FacturesPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <FacturesOverview />
    </DashboardLayout>
  );
}
