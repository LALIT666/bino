// backend/src/engine/worker.ts
import { redis } from "../lib/redis";
import type { OrderMessage } from "../types/order";

export async function startEngineWorker() {
  console.log("⚡ Engine Worker started listening on Redis queue...");

  while (true) {
    try {
      // 0 ka matlab: Block and wait indefinitely jab tak order_queue mein item na aaye
      //result = ["order_queue", "{\"orderId\":...}"]) ya null
      const result = await redis.brpop("order_queue", 0);

      if (!result) {
        continue;
      }

      const order: OrderMessage = JSON.parse(result[1]);

      console.log(
        `🔥 Engine Processing Order: [${order.orderId}] | ${order.side.toUpperCase()} ${order.quantity} BTC @ $${order.price}`,
      );
    } catch (error) {
      console.error(
        "🔴 Error in Engine Worker:",
        error instanceof Error ? error.message : error,
      );

      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}
