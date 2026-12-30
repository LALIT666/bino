import { useQuery } from "@tanstack/react-query";
import { fetchKlines } from "../lib/market";
import { useEffect, useRef } from "react";
import { CandlestickSeries, createChart } from "lightweight-charts";

export default function MiniPriceChart() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["chandle"],
    queryFn: fetchKlines,
  });

  const containerDiv = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerDiv.current || !data) return;

    const chart = createChart(containerDiv.current, {
      width: 400,
      height: 150,
    });

    const miniCandleStickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "",
      downColor: "",
      borderVisible: false,
      wickUpColor: "",
      wickDownColor: "",
    });

    miniCandleStickSeries.setData(
      data.map((c) => ({
        time: c.time as any,
        value: c.close,
      })),
    );

    return () => chart.remove();
  }, [data]);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong: {error.message}</p>;

  return (
    <>
      <div ref={containerDiv} />
    </>
  );
}
