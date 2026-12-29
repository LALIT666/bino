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
