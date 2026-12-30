type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

const now = Math.floor(Date.now() / 1000);
const ONE_MINUTE = 60;

export const mockCandles: Candle[] = [];

let currentPrice = 48150;

for (let i = 35; i >= 0; i--) {
  const open = currentPrice;

  //fake fluctutation
  const change = (Math.random() - 0.49) * 45;
  const close = open + change;
  const high = Math.max(open, close) + Math.random() * 25;
  const low = Math.min(open, close) - Math.random() * 25;

  mockCandles.push({
    time: now - i * ONE_MINUTE,
    open: Number(open.toFixed(1)),
    high: Number(high.toFixed(1)),
    low: Number(low.toFixed(1)),
    close: Number(close.toFixed(1)),
  });

  currentPrice = close;
}
