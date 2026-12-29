"use client";
import { Metadata } from "next";
import Navbar from "../components/Navbar";
import AuthProvider from "../components/AuthProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

// export const metadata: Metadata = {
//   title: "Exchange",
//   description: "Cryptocurrency pairs and spot markets",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />

          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
