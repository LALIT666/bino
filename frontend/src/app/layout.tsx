import { Metadata } from "next";
import Navbar from "../components/Navbar";
import AuthProvider from "../components/AuthProvider";
import QueryProvider from "../components/QueryProvider";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Exchange | Spot Markets",
  description: "Cryptocurrency pairs, spot markets and orderbook",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#08090b",
          color: "#eaecef",
        }}
      >
        <QueryProvider>
          <AuthProvider>
            <Suspense fallback={<div>Loading navigation...</div>}>
              <Navbar />
            </Suspense>
            <main>{children}</main>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
