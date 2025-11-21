"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ServiceOrdersManagement from "@/components/services/ServiceOrdersManagement";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function ServiceOrdersPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canManageSettings">
        <ServiceOrdersManagement />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
