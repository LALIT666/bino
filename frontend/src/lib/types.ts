export type OrderBookDepth = {
  bids: [string, string][];
  asks: [string, string][];
  lastUpdateId: number;
};

export type Ticker24h = {
  symbol: string;
  lastPrice: string;
  high: string;
  low: string;
  volume: string;
  priceChange: string;
  priceChangePercent: string;
};

export type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};
