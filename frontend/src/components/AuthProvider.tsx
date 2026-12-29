"use client";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { api } from "../lib/api";
import axios from "axios";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setUser, setChecking, setSessionError } = useAuthStore();

  useEffect(() => {
    async function checkSession() {
      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          setUser(null);
        } else {
          setSessionError("Could not check your session. Try again.");
        }
      } finally {
        setChecking(false);
      }
    }

    checkSession();
  }, [setUser, setChecking, setSessionError]);

  return <>{children}</>;
}
