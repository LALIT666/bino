"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { FormEvent, useEffect, useState } from "react";
import { api } from "../lib/api";
import Link from "next/link";

type AuthFormProp = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProp) {
  const isSignup = mode === "signup";

  const router = useRouter();
  const searchParams = useSearchParams();

  const user = useAuthStore((state) => state.user);
  const checking = useAuthStore((state) => state.checking);
  const setUser = useAuthStore((state) => state.setUser);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPasswotd] = useState(false);

  const destination = searchParams.get("from") || "/profile";

  useEffect(() => {
    if (!checking && user) {
      router.replace(destination);
    }
  }, [user, checking, destination, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const body = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const endPoint = isSignup ? "/auth/signup" : "/auth/signin";

      const { data } = await api.post(endPoint, body);

      setUser(data.user);
      router.replace(destination);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return <p>Checink session...</p>;
  }

  if (user) {
    return null;
  }

  return (
    <section>
      <h1>{isSignup ? "Create an account" : "log in"}</h1>
      <form onSubmit={handleSubmit}>
        {isSignup && (
          <label>
            Username
            <input
              type="text"
              name="username"
              autoComplete="username"
              minLength={2}
              maxLength={30}
              placeholder="John doe"
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="text"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
          />
        </label>

        <label>
          <div>
            <span>Password</span>
            <button
              type="button"
              onClick={() => setShowPasswotd(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <input
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            minLength={8}
            maxLength={72}
            placeholder="At least 8 characters"
            required
          />
        </label>

        {error && <p role="alert"> {error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Create account" : "Log in "}
        </button>
      </form>

      <p>
        {isSignup ? "Already have an account? " : "New to Exchange?"}
        <Link href={isSignup ? "/login" : "/signup"}>
          {" "}
          {isSignup ? "log in" : "Sign up"}
        </Link>
      </p>
    </section>
  );
}
