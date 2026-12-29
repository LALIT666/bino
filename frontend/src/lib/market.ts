// src/lib/market.ts
import { api } from "./api";

export async function fetchDepth() {
  const { data } = await api.get("/market/depth");
  return data;
}

export async function fetchTicker() {
  const { data } = await api.get("/market/ticker");
  return data;
}

export async function fetchKlines() {
  const { data } = await api.get("/market/klines");
  return data;
}
