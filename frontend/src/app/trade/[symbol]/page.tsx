// src/app/trade/[symbol]/page.tsx
"use client";

import TickerBar from "@/src/components/TickerBar";
import OrderBook from "@/src/components/OrderBook";
import CandleChart from "@/src/components/CandleChart";
import OrderForm from "@/src/components/OrderForm";
import useExchangeWebSocket from "@/src/hooks/useExchangeWebSocket";

export default function TradePage() {
  const { isConnected } = useExchangeWebSocket();

  return (
    <div
      style={{
        background: "#08090b",
        color: "#eaecef",
        minHeight: "100vh",
        padding: "16px 20px",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* 🌌 Top Bar: Ticker & Live WS Status Badge */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#0f1216",
          border: "1px solid #1e2329",
          borderRadius: "8px",
          padding: "12px 20px",
          marginBottom: "16px",
        }}
      >
        <TickerBar />

        {/* Glowing Status Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: isConnected
              ? "rgba(14, 203, 129, 0.1)"
              : "rgba(246, 70, 93, 0.1)",
            border: `1px solid ${isConnected ? "#0ecb81" : "#f6465d"}`,
            padding: "5px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: 600,
            color: isConnected ? "#0ecb81" : "#f6465d",
          }}
        >
          <span style={{ fontSize: "8px" }}>●</span>
          {isConnected ? "LIVE STREAM" : "OFFLINE"}
        </div>
      </div>

      {/* 🚀 Main 3-Column Trading Terminal */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "3fr 1.2fr 1.3fr",
          gap: "16px",
          alignItems: "start",
        }}
      >
        {/* Left Column: Candlestick Chart */}
        <div
          style={{
            background: "#0f1216",
            border: "1px solid #1e2329",
            borderRadius: "8px",
            padding: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <span
              style={{ fontSize: "13px", fontWeight: 700, color: "#848e9c" }}
            >
              BTC/USD Spot Market Chart
            </span>
            <span
              style={{
                fontSize: "11px",
                color: "#fcd535",
                background: "rgba(252, 213, 53, 0.1)",
                padding: "2px 8px",
                borderRadius: "4px",
              }}
            >
              1H CANDLES
            </span>
          </div>
          <CandleChart />
        </div>

        {/* Middle Column: Orderbook Ladder */}
        <div
          style={{
            background: "#0f1216",
            border: "1px solid #1e2329",
            borderRadius: "8px",
            padding: "16px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#848e9c",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Order Book
          </span>
          <OrderBook />
        </div>

        {/* Right Column: Place Order Form */}
        <div
          style={{
            background: "#0f1216",
            border: "1px solid #1e2329",
            borderRadius: "8px",
            padding: "16px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#848e9c",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Trade BTC
          </span>
          <OrderForm />
        </div>
      </div>
    </div>
  );
}
