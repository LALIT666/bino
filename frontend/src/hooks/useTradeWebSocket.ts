"use client";
import { OrderBookDepth } from "./../lib/types";
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

// type WsMessage = {
//   type: "ORDERBOOK_UPDATE";
//   data: OrderBookDepth;
// };

export function useTradeWebSocket() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:4000");
    socket.onopen = () => {
      console.log("Connected to WS");
    };
    socket.onmessage = (event) => {
      const parsedData = JSON.parse(event.data);
      if (parsedData.type === "ORDERBOOK_UPDATE") {
        queryClient.setQueryData(["depth"], parsedData.data);
      }
    };

    return () => socket.close();
  }, [queryClient]);
}
