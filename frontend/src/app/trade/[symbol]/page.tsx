"use client";
import TickerBar from "@/src/components/TickerBar";
import OrderBook from "@/src/components/OrderBook";
import CandleChart from "@/src/components/CandleChart";
import OrderForm from "@/src/components/OrderForm";
import useExchangeWebSocket from "@/src/hooks/useExchangeWebSocket";

export default function TradePage() {
  const { isConnected } = useExchangeWebSocket();
  return (
    <div>
      <span>
        Status: {isConnected ? "🟢🟢🟢🟢 Live" : "🔴🔴🔴🔴 Disconnected"}
      </span>
      <hr />

      <TickerBar />
      <hr />

      <div>
        <CandleChart />
        <OrderBook />
        <OrderForm />
      </div>
    </div>
  );
}
