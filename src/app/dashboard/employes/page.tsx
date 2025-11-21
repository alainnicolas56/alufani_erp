"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import EmployesOverview from "@/components/employes/EmployesOverview";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function EmployesPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canManageEmployees">
        <EmployesOverview />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
