import { Metadata } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import MySQLAdmin from "@/components/admin/MySQLAdmin";

export const metadata: Metadata = {
  title: "Administration MySQL | ALUFANI ERP",
  description: "Gestion de la base de données MySQL",
};

export default function AdminPage() {
  return (
    <DashboardLayout>
      <MySQLAdmin />
    </DashboardLayout>
  );
}
