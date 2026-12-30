// src/lib/market.ts
import { api } from "./api";
import { Candle, OrderBookDepth, Ticker24h } from "./types";

export async function fetchDepth(): Promise<OrderBookDepth> {
  const { data } = await api.get("/market/depth");
  if (!data) {
    throw Error("Data is unavaliable");
  }
  return data;
}

export async function fetchTicker(): Promise<Ticker24h> {
  const { data } = await api.get("/market/ticker");
  return data;
}

export async function fetchKlines(): Promise<Candle[]> {
  const { data } = await api.get("/market/klines");
  return data;
}
