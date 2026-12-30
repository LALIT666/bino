// src/components/OrderForm.tsx
"use client";

import { FormEvent, useState } from "react";
import { api } from "@/src/lib/api";

type OrderFormState = {
  side: "buy" | "sell";
  orderType: "limit" | "market";
  price: string;
  quantity: string;
};

export default function OrderForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formState, setFormState] = useState<OrderFormState>({
    side: "buy",
    orderType: "limit",
    price: "48200",
    quantity: "0.1",
  });

  const isBuy = formState.side === "buy";
  const totalOrderValue =
    (Number(formState.price) || 0) * (Number(formState.quantity) || 0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await api.post("/market/order", {
        side: formState.side,
        price: formState.price,
        quantity: formState.quantity,
      });

      if (result.status >= 200 && result.status < 300) {
        setFormState((prev) => ({ ...prev, price: "", quantity: "" }));
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "14px" }}
    >
      {/* 🟢 BUY / 🔴 SELL Switch Buttons */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6px",
          background: "#161a1f",
          padding: "3px",
          borderRadius: "6px",
        }}
      >
        <button
          type="button"
          onClick={() => setFormState({ ...formState, side: "buy" })}
          style={{
            padding: "8px",
            border: "none",
            borderRadius: "4px",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            background: isBuy ? "#0ecb81" : "transparent",
            color: isBuy ? "#000000" : "#848e9c",
            transition: "all 0.2s",
          }}
        >
          Buy
        </button>
        <button
          type="button"
          onClick={() => setFormState({ ...formState, side: "sell" })}
          style={{
            padding: "8px",
            border: "none",
            borderRadius: "4px",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            background: !isBuy ? "#f6465d" : "transparent",
            color: !isBuy ? "#ffffff" : "#848e9c",
            transition: "all 0.2s",
          }}
        >
          Sell
        </button>
      </div>

      {/* LIMIT / MARKET Tabs */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          fontSize: "12px",
          borderBottom: "1px solid #1e2329",
          paddingBottom: "8px",
        }}
      >
        <button
          type="button"
          onClick={() => setFormState({ ...formState, orderType: "limit" })}
          style={{
            background: "none",
            border: "none",
            color: formState.orderType === "limit" ? "#fcd535" : "#848e9c",
            fontWeight: 600,
            cursor: "pointer",
            borderBottom:
              formState.orderType === "limit" ? "2px solid #fcd535" : "none",
            paddingBottom: "4px",
          }}
        >
          Limit
        </button>
        <button
          type="button"
          onClick={() =>
            setFormState({ ...formState, orderType: "market", price: "" })
          }
          style={{
            background: "none",
            border: "none",
            color: formState.orderType === "market" ? "#fcd535" : "#848e9c",
            fontWeight: 600,
            cursor: "pointer",
            borderBottom:
              formState.orderType === "market" ? "2px solid #fcd535" : "none",
            paddingBottom: "4px",
          }}
        >
          Market
        </button>
      </div>

      {/* Price Field */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label style={{ fontSize: "11px", color: "#848e9c" }}>Price</label>
        <div style={{ position: "relative" }}>
          <input
            type="number"
            step="0.1"
            value={formState.price}
            onChange={(e) =>
              setFormState({ ...formState, price: e.target.value })
            }
            disabled={formState.orderType === "market"}
            placeholder={
              formState.orderType === "market" ? "Market Price" : "0.00"
            }
            style={{
              width: "100%",
              padding: "10px 45px 10px 10px",
              background: "#161a1f",
              border: "1px solid #23272e",
              borderRadius: "4px",
              color: "#ffffff",
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "10px",
              fontSize: "12px",
              color: "#848e9c",
            }}
          >
            USD
          </span>
        </div>
      </div>

      {/* Quantity Field */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label style={{ fontSize: "11px", color: "#848e9c" }}>Quantity</label>
        <div style={{ position: "relative" }}>
          <input
            type="number"
            step="0.01"
            value={formState.quantity}
            onChange={(e) =>
              setFormState({ ...formState, quantity: e.target.value })
            }
            placeholder="0.00"
            required
            style={{
              width: "100%",
              padding: "10px 45px 10px 10px",
              background: "#161a1f",
              border: "1px solid #23272e",
              borderRadius: "4px",
              color: "#ffffff",
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "10px",
              fontSize: "12px",
              color: "#848e9c",
            }}
          >
            BTC
          </span>
        </div>
      </div>

      {/* Total Box */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          background: "#161a1f",
          padding: "10px",
          borderRadius: "4px",
          fontSize: "12px",
        }}
      >
        <span style={{ color: "#848e9c" }}>Order Total:</span>
        <span style={{ color: "#ffffff", fontWeight: 700 }}>
          ${totalOrderValue.toFixed(2)} USD
        </span>
      </div>

      {error && (
        <p style={{ color: "#f6465d", fontSize: "12px", margin: "0" }}>
          {error}
        </p>
      )}

      {/* Big Action Submit Button */}
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "12px",
          border: "none",
          borderRadius: "6px",
          fontSize: "14px",
          fontWeight: 700,
          cursor: loading ? "wait" : "pointer",
          background: isBuy ? "#0ecb81" : "#f6465d",
          color: isBuy ? "#000000" : "#ffffff",
          boxShadow: isBuy
            ? "0 0 15px rgba(14, 203, 129, 0.3)"
            : "0 0 15px rgba(246, 70, 93, 0.3)",
          transition: "opacity 0.2s",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? "Processing..." : isBuy ? "Buy BTC" : "Sell BTC"}
      </button>
    </form>
  );
}
