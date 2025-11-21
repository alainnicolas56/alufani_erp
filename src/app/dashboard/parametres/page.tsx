"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ParametresOverview from "@/components/parametres/ParametresOverview";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function ParametresPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canManageSettings">
        <ParametresOverview />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
