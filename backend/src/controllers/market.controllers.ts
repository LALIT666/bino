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

  res
    .status(201)
    .json({ message: "Order Placed", order: { side, price, quantity } });
}
