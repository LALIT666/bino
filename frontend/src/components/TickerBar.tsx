// src/components/TickerBar.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTicker } from "@/src/lib/market";

export default function TickerBar() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["ticker"],
    queryFn: fetchTicker,
  });

  if (isLoading)
    return (
      <p style={{ color: "#848e9c", fontSize: "13px" }}>Loading ticker...</p>
    );
  if (isError || !data)
    return (
      <p style={{ color: "#f6465d", fontSize: "13px" }}>Error loading ticker</p>
    );

  const isPositive = !data.priceChange?.startsWith("-");

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "28px",
        flexWrap: "wrap",
        fontFamily: "monospace",
      }}
    >
      {/* Symbol & Last Price */}
      <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
        <span
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.5px",
          }}
        >
          {data.symbol}
        </span>
        <span
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: isPositive ? "#0ecb81" : "#f6465d",
          }}
        >
          ${Number(data.lastPrice).toLocaleString()}
        </span>
      </div>

      {/* 24h Change */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "11px", color: "#848e9c" }}>24h Change</span>
        <span
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: isPositive ? "#0ecb81" : "#f6465d",
          }}
        >
          {isPositive ? "+" : ""}
          {data.priceChange} ({data.priceChangePercent}%)
        </span>
      </div>

      {/* 24h High */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "11px", color: "#848e9c" }}>24h High</span>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#eaecef" }}>
          ${Number(data.high).toLocaleString()}
        </span>
      </div>

      {/* 24h Low */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "11px", color: "#848e9c" }}>24h Low</span>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#eaecef" }}>
          ${Number(data.low).toLocaleString()}
        </span>
      </div>

      {/* 24h Volume */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "11px", color: "#848e9c" }}>
          24h Volume (USD)
        </span>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#eaecef" }}>
          ${Number(data.volume).toLocaleString()}
        </span>
      </div>
    </div>
  );
}
