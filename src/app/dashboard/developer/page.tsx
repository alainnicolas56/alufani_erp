"use client";

import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DeveloperTools from "@/components/developer/DeveloperTools";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function DeveloperPage() {
  return (
    <DashboardLayout>
      <ProtectedRoute requiredPermission="canAccessDeveloperTools">
        <DeveloperTools />
      </ProtectedRoute>
    </DashboardLayout>
  );
}
