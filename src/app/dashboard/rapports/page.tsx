"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import RapportsOverview from "@/components/rapports/RapportsOverview";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function RapportsPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canAccessReports">
        <RapportsOverview />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
