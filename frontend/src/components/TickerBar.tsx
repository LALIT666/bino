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
      <span>{data.symbol}</span>
      <span>{data.lastPrice}</span>
      <span>{data.high}</span>
      <span>{data.low}</span>
      <span>{data.volume}</span>
    </div>
  );
}
