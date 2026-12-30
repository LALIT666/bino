// src/components/OrderBook.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchDepth } from "@/src/lib/market";

export default function OrderBook() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["depth"],
    queryFn: fetchDepth,
  });

  if (isLoading)
    return (
      <p style={{ color: "#848e9c", fontSize: "12px" }}>Loading orderbook...</p>
    );
  if (isError || !data)
    return (
      <p style={{ color: "#f6465d", fontSize: "12px" }}>Error loading depth</p>
    );

  return (
    <div style={{ fontFamily: "monospace", fontSize: "12px" }}>
      {/* Table Headers */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#848e9c",
          paddingBottom: "6px",
          borderBottom: "1px solid #1e2329",
          marginBottom: "8px",
        }}
      >
        <span>Price (USD)</span>
        <span>Size (BTC)</span>
      </div>

      {/* ASKS (Sellers - Red) */}
      <div
        style={{ display: "flex", flexDirection: "column-reverse", gap: "3px" }}
      >
        {data.asks.slice(0, 7).map(([price, size], index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "3px 4px",
              borderRadius: "2px",
              background: "rgba(246, 70, 93, 0.05)",
            }}
          >
            <span style={{ color: "#f6465d", fontWeight: 600 }}>
              {Number(price).toFixed(1)}
            </span>
            <span style={{ color: "#eaecef" }}>{Number(size).toFixed(4)}</span>
          </div>
        ))}
      </div>

      {/* SPREAD / MID PRICE BAR */}
      <div
        style={{
          padding: "8px 0",
          margin: "6px 0",
          borderTop: "1px solid #1e2329",
          borderBottom: "1px solid #1e2329",
          textAlign: "center",
        }}
      >
        <span style={{ fontSize: "14px", fontWeight: 700, color: "#0ecb81" }}>
          ${data.asks[0] ? Number(data.asks[0][0]).toFixed(1) : "---"}
        </span>
        <span style={{ color: "#848e9c", fontSize: "11px", marginLeft: "6px" }}>
          Market Spread
        </span>
      </div>

      {/* BIDS (Buyers - Green) */}
      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        {data.bids.slice(0, 7).map(([price, size], index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "3px 4px",
              borderRadius: "2px",
              background: "rgba(14, 203, 129, 0.05)",
            }}
          >
            <span style={{ color: "#0ecb81", fontWeight: 600 }}>
              {Number(price).toFixed(1)}
            </span>
            <span style={{ color: "#eaecef" }}>{Number(size).toFixed(4)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
