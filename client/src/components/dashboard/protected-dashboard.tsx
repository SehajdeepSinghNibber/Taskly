"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/authStore";

export function ProtectedDashboard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    void restoreSession().then((authenticated) => {
      if (!active) return;
      if (authenticated) setReady(true);
      else router.replace("/login");
    });
    return () => {
      active = false;
    };
  }, [restoreSession, router]);

  if (!ready)
    return (
      <main className="dashboard-loading" aria-live="polite">
        <span className="loading-mark">
          <span />
        </span>
        <p>Getting your space ready…</p>
      </main>
    );
  return children;
}
