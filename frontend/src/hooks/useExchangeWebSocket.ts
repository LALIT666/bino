"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

export default function useExchangeWebSocket() {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4000");
    ws.onopen = () => {
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "ORDERBOOK_UPDATE") {
        queryClient.setQueryData(["depth"], parsedMessage.data);
      } else if (parsedMessage.type === "TICKER_UPDATE") {
        queryClient.setQueryData(["ticker"], parsedMessage.data);
      }
    };

    ws.onerror = (error) => {
      console.log("Sth went wrong in connecting ws: ", error);
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    return () => ws.close();
  }, []);

  return { isConnected };
}
