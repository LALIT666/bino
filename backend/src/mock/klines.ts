type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export const mockCandles: Candle[] = [
  { time: 1706600000, open: 48000, high: 48500, low: 47800, close: 48227 },
  { time: 1706600002, open: 48002, high: 48502, low: 47802, close: 48229 },
];
