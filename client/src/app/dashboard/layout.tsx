import { ProtectedDashboard } from "@/components/dashboard/protected-dashboard";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ProtectedDashboard>{children}</ProtectedDashboard>;
}
