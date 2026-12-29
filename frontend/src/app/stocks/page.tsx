import ProtectedRoute from "@/src/components/ProtectedRoute";

export default function StocksPage() {
  return (
    <ProtectedRoute>
      <section>
        <h1>Stock market</h1>
        <p>the market will directly appear here</p>
      </section>
    </ProtectedRoute>
  );
}
