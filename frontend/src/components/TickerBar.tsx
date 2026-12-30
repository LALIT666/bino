"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchTicker } from "../lib/market";

export default function TickerBar() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["ticker"],
    queryFn: fetchTicker,
  });

  if (isLoading) return <p>Loading ticker...</p>;
  if (isError) return <p>Error loading ticker</p>;
  if (!data) {
    return <p>No data avaliable</p>;
  }

  return (
    <div>
      <span>Symbol - {data.symbol}</span>
      <br />
      <span>LastPrice - {data.lastPrice}</span>
      <br />
      <span>high - {data.high}</span>
      <br />

      <span>Low - {data.low}</span>
      <br />
      <span>Volume - {data.volume}</span>
    </div>
  );
}
