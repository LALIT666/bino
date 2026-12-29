"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchDepth } from "../lib/market";

export default function OrderBook() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["depth"],
    queryFn: fetchDepth,
  });

  if (isLoading) return <p>Loading orderbook...</p>;
  if (isError) return <p>Error in Loading orderbook</p>;
  if (!data) return <p>No data Avaliabe</p>;

  return (
    <>
      <div>
        <p>Asks</p>
        {data.asks.map(([price, size], index) => (
          <div key={index}>
            Price: {price} | Size: {size}
          </div>
        ))}
      </div>

      <div>
        <p>Bids</p>
        {data.bids.map(([price, size], index) => (
          <div key={index}>
            Price: {price} | size: {size}
          </div>
        ))}
      </div>
    </>
  );
}
