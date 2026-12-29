type OrderbookDepth = {
  bids: [string, string][];
  asks: [string, string][];

  lastUpdateId: number;
};

export const mockOrderbook: OrderbookDepth = {
  bids: [
    ["48200.0", "0.5"],
    ["48190.0", "1.2"],
    ["48180.0", "2.0"],
  ],
  asks: [
    ["48210.0", "0.8"],
    ["48220.0", "1.5"],
    ["48230.0", "0.3"],
  ],
  lastUpdateId: 1,
};
