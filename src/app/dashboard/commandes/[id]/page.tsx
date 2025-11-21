import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CommandeDetail from "@/components/commandes/CommandeDetail";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface CommandePageProps {
  params: Promise<{ id: string }>;
}

export default async function CommandePage({ params }: CommandePageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { id } = await params;

  return (
    <DashboardLayout>
      <CommandeDetail commandeId={parseInt(id)} />
    </DashboardLayout>
  );
}
