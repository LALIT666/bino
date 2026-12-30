import type { Request, Response } from "express";
import { mockOrderbook } from "../mock/orderbook";
import { mockTicker } from "../mock/ticker";
import { mockCandles } from "../mock/klines";

export function getDepth(req: Request, res: Response) {
  res.status(200).json(mockOrderbook);
}

export function getTicker(req: Request, res: Response) {
  res.status(200).json(mockTicker);
}

export function getKlines(req: Request, res: Response) {
  res.status(200).json(mockCandles);
}

export function createOrder(req: Request, res: Response) {
  const { side, price, quantity } = req.body;

  if (!side || !price || !quantity) {
    return res.status(400).json({ error: "Missing fields" });
  }

  if (side == "buy") {
    mockOrderbook.bids.push([String(price), String(quantity)]);
    //des
    mockOrderbook.bids.sort((a, b) => Number(b[0]) - Number(a[0]));
  } else {
    mockOrderbook.asks.push([String(price), String(quantity)]);
    //asc
    mockOrderbook.asks.sort((a, b) => Number(a[0]) - Number(b[0]));
  }

  mockOrderbook.lastUpdateId++;

  res
    .status(201)
    .json({ message: "Order Placed", currentOrderbook: mockOrderbook });
}
