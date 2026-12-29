"use client";

import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { ReactNode, useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);
  const checking = useAuthStore((state) => state.checking);
  const sessionError = useAuthStore((state) => state.sessionError);

  useEffect(() => {
    if (!checking && !user && !sessionError) {
      //ye wali line
      router.replace(`/login?from=${encodeURIComponent(pathname)} `);
    }
  }, [user, checking, sessionError, router, pathname]);

  if (checking) return <p>Checking session...</p>;

  if (sessionError) {
    return (
      <div>
        <p role="alert">{sessionError}</p>
        <button onClick={() => window.location.reload}>Retry</button>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}
