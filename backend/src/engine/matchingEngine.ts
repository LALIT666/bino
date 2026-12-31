import type { OrderMessage } from "../types/order";
import { v4 as uuidv4 } from "uuid";

type ExecutedTrade = {
  tradeId: string;
  price: number;
  quantity: number;
  makerOrderId: string;
  takerOrderId: string;
  timestamp: number;
};

type BookOrder = {
  orderId: string;
  price: number;
  quantity: number;
};

type OrderbookDepth = {
  bids: BookOrder[];
  asks: BookOrder[];
  lastUpdateId: number;
};

type EngineResult = {
  trades: ExecutedTrade[];
  orderbook: OrderbookDepth;
};

let orderbook: OrderbookDepth = {
  bids: [
    { orderId: uuidv4(), price: 48000, quantity: 0.5 },
    { orderId: uuidv4(), price: 47900, quantity: 1.2 },
  ],
  asks: [
    { orderId: uuidv4(), price: 48100, quantity: 1.0 },
    { orderId: uuidv4(), price: 48200, quantity: 0.3 },
  ],
  lastUpdateId: 0,
};

orderbook.bids.sort((a, b) => b.price - a.price);

orderbook.asks.sort((a, b) => a.price - b.price);

export function processOrder(order: OrderMessage): EngineResult {
  const trades: ExecutedTrade[] = [];
  let remainingQuantity = order.quantity;
  if (order.side === "buy") {
    while (remainingQuantity > 0 && orderbook.asks.length > 0) {
      const bestAsk = orderbook.asks[0];
      if (!bestAsk || order.price < Number(bestAsk.price)) {
        break;
      }

      const askQty = Number(bestAsk.quantity);
      const matchedQuantity = Math.min(remainingQuantity, askQty);
      remainingQuantity -= matchedQuantity;
      const sellerRemaining = askQty - matchedQuantity;

      const ExecutedTradeObject: ExecutedTrade = {
        tradeId: uuidv4(),
        price: Number(bestAsk.price),
        quantity: matchedQuantity,
        makerOrderId: bestAsk.orderId,
        takerOrderId: order.orderId,
        timestamp: Date.now(),
      };

      trades.push(ExecutedTradeObject);

      sellerRemaining === 0
        ? orderbook.asks.shift()
        : (bestAsk.quantity = sellerRemaining);
    }

    if (remainingQuantity > 0) {
      orderbook.bids.push({
        orderId: order.orderId,
        price: order.price,
        quantity: remainingQuantity,
      });
    }

    orderbook.bids.sort((a, b) => b.price - a.price);
  } else {
    while (remainingQuantity > 0 && orderbook.bids.length > 0) {
      const bestbid = orderbook.bids[0];

      if (!bestbid || order.price > bestbid.price) {
        break;
      }
      const bidQty = bestbid.quantity;

      const matchedQuantity = Math.min(remainingQuantity, bidQty);

      remainingQuantity -= matchedQuantity;

      const buyerRemaining = bidQty - matchedQuantity;

      const executedTrade: ExecutedTrade = {
        tradeId: uuidv4(),
        price: bestbid.price,
        quantity: matchedQuantity,
        makerOrderId: bestbid.orderId,
        takerOrderId: order.orderId,
        timestamp: Date.now(),
      };

      trades.push(executedTrade);

      buyerRemaining === 0
        ? orderbook.bids.shift()
        : (bestbid.quantity = buyerRemaining);
    }

    if (remainingQuantity > 0) {
      orderbook.asks.push({
        orderId: order.orderId,
        price: order.price,
        quantity: remainingQuantity,
      });

      orderbook.asks.sort((a, b) => a.price - b.price);
    }
  }

  orderbook.lastUpdateId++;
  return { trades, orderbook };
}
