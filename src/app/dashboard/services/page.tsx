"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ServicesOverview from "@/components/services/ServicesOverview";

export default function ServicesPage() {
  return (
    <DashboardLayout>
      <ServicesOverview />
    </DashboardLayout>
  );
}
