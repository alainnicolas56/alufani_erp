import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CommandesOverview from "@/components/commandes/CommandesOverview";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function CommandesPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <CommandesOverview />
    </DashboardLayout>
  );
}
