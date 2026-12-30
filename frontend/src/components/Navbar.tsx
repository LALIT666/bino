"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useState } from "react";
import { api } from "@/src/lib/api";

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
    setLoggingOut(true);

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
    <header
      style={{
        background: "#08090b",
        borderBottom: "1px solid #1e2329",
        padding: "0 24px",
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* 🚀 Left Section: Logo & Main Navigation Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        {/* Brand Logo */}
        <Link
          href="/"
          style={{
            fontSize: "18px",
            fontWeight: 800,
            color: "#ffffff",
            textDecoration: "none",
            letterSpacing: "-0.5px",
          }}
        >
          Exchange<span style={{ color: "#0ecb81" }}>.</span>
        </Link>

        {/* Navigation Bar Links */}
        <nav style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link
            href="/"
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: pathname === "/" ? "#ffffff" : "#848e9c",
              textDecoration: "none",
              borderBottom:
                pathname === "/"
                  ? "2px solid #0ecb81"
                  : "2px solid transparent",
              paddingBottom: "4px",
              transition: "all 0.2s",
            }}
          >
            Home
          </Link>

          <Link
            href="/trade/BTC_USD"
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: pathname.startsWith("/trade") ? "#ffffff" : "#848e9c",
              textDecoration: "none",
              borderBottom: pathname.startsWith("/trade")
                ? "2px solid #0ecb81"
                : "2px solid transparent",
              paddingBottom: "4px",
              transition: "all 0.2s",
            }}
          >
            Trade (Spot)
          </Link>

          <Link
            href="/stocks"
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: pathname === "/stocks" ? "#ffffff" : "#848e9c",
              textDecoration: "none",
              borderBottom:
                pathname === "/stocks"
                  ? "2px solid #0ecb81"
                  : "2px solid transparent",
              paddingBottom: "4px",
              transition: "all 0.2s",
            }}
          >
            Markets
          </Link>
        </nav>
      </div>

      {/* 👤 Right Section: Auth State / Profile / Logout / Sign In */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {checking ? (
          <span style={{ fontSize: "12px", color: "#848e9c" }}>
            Checking session...
          </span>
        ) : user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* User Profile Link */}
            <Link
              href="/profile"
              style={{
                fontSize: "13px",
                color: "#eaecef",
                textDecoration: "none",
                fontWeight: 600,
                background: "#161a1f",
                padding: "6px 12px",
                borderRadius: "4px",
                border: "1px solid #23272e",
              }}
            >
              👤 {user.username}
            </Link>

            {/* Logout Action Button */}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              style={{
                background: "transparent",
                border: "1px solid #f6465d",
                color: "#f6465d",
                padding: "6px 14px",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: loggingOut ? "wait" : "pointer",
                transition: "all 0.2s",
              }}
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link
              href="/login"
              style={{
                color: "#eaecef",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                padding: "6px 12px",
              }}
            >
              Log In
            </Link>

            <Link
              href="/signup"
              style={{
                background: "#0ecb81",
                color: "#000000",
                textDecoration: "none",
                padding: "6px 16px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: 700,
                transition: "opacity 0.2s",
              }}
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>

      {/* Error Popup (if logout fails) */}
      {error && (
        <span
          role="alert"
          style={{
            position: "absolute",
            top: "60px",
            right: "24px",
            background: "#f6465d",
            color: "#ffffff",
            padding: "6px 12px",
            borderRadius: "4px",
            fontSize: "12px",
          }}
        >
          {error}
        </span>
      )}
    </header>
  );
}
