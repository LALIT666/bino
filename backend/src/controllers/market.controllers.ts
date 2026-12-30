import type { Request, Response } from "express";
import { mockOrderbook } from "../mock/orderbook";
import { mockTicker } from "../mock/ticker";
import { mockCandles } from "../mock/klines";
import { broadcast } from "../ws/wsServer";
import { v4 as uuidv4 } from "uuid";
import { redis } from "../lib/redis";
import type { OrderMessage } from "../types/order";

export function getDepth(req: Request, res: Response) {
  res.status(200).json(mockOrderbook);
}

export function getTicker(req: Request, res: Response) {
  res.status(200).json(mockTicker);
}

export function getKlines(req: Request, res: Response) {
  res.status(200).json(mockCandles);
}

// export function createOrderr(req: Request, res: Response) {
//   const { side, price, quantity } = req.body;

//   if (!side || !price || !quantity) {
//     return res.status(400).json({ error: "Missing fields" });
//   }
//   if (price <= 0 || quantity <= 0) {
//     return res
//       .status(400)
//       .json({ error: "Price and quantity must be positive" });
//   }

//   if (side === "buy") {
//     // --- BUY LOGIC ---
//     const bestAsk = mockOrderbook.asks[0];
//     if (bestAsk && Number(price) >= Number(bestAsk[0])) {
//       const askQty = Number(bestAsk[1]);
//       if (Number(quantity) >= askQty) {
//         mockOrderbook.asks.shift();
//       } else {
//         bestAsk[1] = String(askQty - Number(quantity));
//       }
//     } else {
//       mockOrderbook.bids.push([String(price), String(quantity)]);
//       mockOrderbook.bids.sort((a, b) => Number(b[0]) - Number(a[0]));
//     }
//   } else {
//     // --- SELL LOGIC ---
//     const bestBid = mockOrderbook.bids[0];
//     if (bestBid && Number(price) <= Number(bestBid[0])) {
//       const bestBidQty = Number(bestBid[1]);
//       if (Number(quantity) >= bestBidQty) {
//         mockOrderbook.bids.shift();
//       } else {
//         bestBid[1] = String(bestBidQty - Number(quantity));
//       }
//     } else {
//       mockOrderbook.asks.push([String(price), String(quantity)]);
//       mockOrderbook.asks.sort((a, b) => Number(a[0]) - Number(b[0]));
//     }
//   }

//   mockOrderbook.lastUpdateId++;
//   broadcast({
//     type: "ORDERBOOK_UPDATE",
//     data: mockOrderbook,
//   });

//   res.status(201).json({
//     message: "Order Placed",
//     currentOrderbook: mockOrderbook,
//   });
// }

export async function createOrder(req: Request, res: Response) {
  const { side, price, quantity } = req.body;

  if (!side || !price || !quantity) {
    return res.status(400).json({ error: "Missing fields" });
  }
  if (price <= 0 || quantity <= 0) {
    return res
      .status(400)
      .json({ error: "Price and quantity must be positive" });
  }
  const orderId = uuidv4();

  const order: OrderMessage = {
    orderId,
    symbol: "BTC_USD",
    side,
    price: Number(price),
    quantity: Number(quantity),
    timestamp: Date.now(),
  };

  await redis.lpush("order_queue", JSON.stringify(order));

  res.status(202).json({ message: "Order placed in queue", orderId });
}
