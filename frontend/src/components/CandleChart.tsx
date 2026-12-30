// src/components/CandleChart.tsx
"use client";

import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  createChart,
  ColorType,
  IChartApi,
  CandlestickSeries,
} from "lightweight-charts";
import { fetchKlines } from "@/src/lib/market";

export default function CandleChart() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["candles"],
    queryFn: fetchKlines,
  });

  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<IChartApi | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current || !data) return;

    // Dark Trading Terminal Styling for TradingView Chart
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 420,
      layout: {
        background: { type: ColorType.Solid, color: "#0f1216" },
        textColor: "#848e9c",
        fontSize: 12,
      },
      grid: {
        vertLines: { color: "#161a1f" },
        horzLines: { color: "#161a1f" },
      },
      crosshair: {
        vertLine: { color: "#474d57", width: 1, style: 3 },
        horzLine: { color: "#474d57", width: 1, style: 3 },
      },
      timeScale: {
        borderColor: "#23272e",
        timeVisible: true,
      },
      rightPriceScale: {
        borderColor: "#23272e",
      },
    });

    chartInstanceRef.current = chart;

    // Pro Neon Candlestick Series
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#0ecb81",
      downColor: "#f6465d",
      borderVisible: false,
      wickUpColor: "#0ecb81",
      wickDownColor: "#f6465d",
    });

    candlestickSeries.setData(
      data.map((c) => ({
        time: c.time as any,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      })),
    );

    chart.timeScale().fitContent();

    // 🚀 DYNAMIC AUTO-RESIZE: Screen choti/badi hone par chart instantly adjust hoga
    const handleResize = () => {
      if (chartContainerRef.current && chartInstanceRef.current) {
        chartInstanceRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [data]);

  if (isLoading)
    return (
      <p style={{ color: "#848e9c", padding: "20px" }}>
        Loading chart engine...
      </p>
    );
  if (isError)
    return (
      <p style={{ color: "#f6465d", padding: "20px" }}>
        Error: {error.message}
      </p>
    );

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <div
        ref={chartContainerRef}
        style={{ width: "100%", borderRadius: "6px", overflow: "hidden" }}
      />
    </div>
  );
}
