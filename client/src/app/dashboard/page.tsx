import type { Metadata } from "next";
import { DashboardApp } from "@/components/dashboard/dashboard-app";

export const metadata: Metadata = { title: "My tasks | Taskly" };

export default function DashboardPage() {
  return <DashboardApp />;
}
