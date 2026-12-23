"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "../store/useAuthStore";
import { useState } from "react";
import { api } from "../lib/api";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);

  const checking = useAuthStore((state) => state.checking);
  const setUser = useAuthStore((state) => state.setUser);

  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setError("");

    try {
      await api.post("/auth/logout");
      setUser(null);
      router.push("/");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Logout failed");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header>
      <nav>
        <Link href="/">Exchange</Link>
        <br />
        <Link href="/">Home {pathname === "/" ? "(current)" : ""}</Link>
        <br />
        <Link href="/stocks">
          Stocks{pathname === "/stocks" ? "(current)" : ""}
        </Link>
        <br />

        <div>
          {checking ? (
            <span>Checking session...</span>
          ) : user ? (
            <>
              <Link href="/profile">{user.username}</Link>
              <button onClick={handleLogout} disabled={loggingOut}>
                {loggingOut ? "logging out.." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <br />
              <Link href="/signup">Signup</Link>
            </>
          )}
        </div>
      </nav>
      {error && <p role="alert">{error}</p>}
    </header>
  );
}
