import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ClientDetail from "@/components/clients/ClientDetail";
import { use } from "react";

export default function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <DashboardLayout>
      <ClientDetail clientId={id} />
    </DashboardLayout>
  );
}
