export const instant = false;

import DashboardHeader from "@/widgets/dashboard-header/dashboard-header";

import Container from "@/components/shared/container";
import Sidebar from "@/widgets/sidebar/sidebar";
import { requireAuth } from "@/lib/session";

interface Props {
  children: React.ReactNode;
}

export default async function PrivateLayout({ children }: Props) {
  const { user } = await requireAuth();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <DashboardHeader user={user} />

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 shrink-0 border-r lg:flex flex-col bg-sidebar">
          <Sidebar />
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden py-4">
          <Container>{children}</Container>
        </main>
      </div>
    </div>
  );
}
