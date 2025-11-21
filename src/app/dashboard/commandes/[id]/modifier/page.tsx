import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CommandeModifier from "@/components/commandes/CommandeModifier";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface CommandeModifierPageProps {
  params: Promise<{ id: string }>;
}

export default async function CommandeModifierPage({
  params,
}: CommandeModifierPageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { id } = await params;

  return (
    <DashboardLayout>
      <CommandeModifier commandeId={parseInt(id)} />
    </DashboardLayout>
  );
}
