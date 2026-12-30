import TickerBar from "@/src/components/TickerBar";
import OrderBook from "@/src/components/OrderBook";

export default function TradePage() {
  return (
    <div>
      <hr />

      <TickerBar />
      <hr />
      <OrderBook />
    </div>
  );
}
