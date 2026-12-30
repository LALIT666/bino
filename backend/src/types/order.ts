export type OrderMessage = {
  orderId: string;
  symbol: string;
  side: "buy" | "sell";
  price: number;
  quantity: number;
  timestamp: number;
};
