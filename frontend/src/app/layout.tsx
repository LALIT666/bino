import { Metadata } from "next";
import Navbar from "../components/Navbar";
import AuthProvider from "../components/AuthProvider";

import QueryProvider from "../components/QueryProvider";

export const metadata: Metadata = {
  title: "Exchange",
  description: "Cryptocurrency pairs and spot markets",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AuthProvider>
            <Navbar />

            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
