import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ClientsOverview from "@/components/clients/ClientsOverview";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ClientsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <ClientsOverview />
    </DashboardLayout>
  );
}
