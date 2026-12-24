import type { Metadata } from "next";
import { LandingContent } from "@/components/landing/landing-content";

export const metadata: Metadata = {
  title: "Taskly | Make room for what matters",
  description:
    "A clear, calm place to keep your daily tasks in view and make room for what matters.",
};

export default function HomePage() {
  return <LandingContent />;
}
