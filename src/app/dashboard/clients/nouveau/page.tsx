import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import NouveauClientForm from "@/components/clients/NouveauClientForm";

export default async function NouveauClientPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <NouveauClientForm />
    </DashboardLayout>
  );
}
