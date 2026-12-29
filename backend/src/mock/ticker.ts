type Ticker24h = {
  symbol: string;
  lastPrice: string;
  high: string;
  low: string;
  volume: string;
  priceChange: string;
  priceChangePercent: string;
};

export const mockTicker: Ticker24h = {
  symbol: "BTC_USD",
  lastPrice: "48227.2",
  high: "49256.6",
  low: "48095.5",
  volume: "741471.77",
  priceChange: "-175.6",
  priceChangePercent: "-0.36",
};
