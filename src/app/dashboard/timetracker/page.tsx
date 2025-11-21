import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import TimeTrackerContent from "@/components/timetracker/TimeTrackerContent";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function TimeTrackerPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
      <TimeTrackerContent />
    </DashboardLayout>
  );
}
