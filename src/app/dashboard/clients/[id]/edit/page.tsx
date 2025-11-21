import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ClientEdit from "@/components/clients/ClientEdit";
import { use } from "react";

export default function ClientEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <DashboardLayout>
      <ClientEdit clientId={id} />
    </DashboardLayout>
  );
}
