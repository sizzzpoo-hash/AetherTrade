'use client';

import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData, Time } from 'lightweight-charts';
import { generateCandlestickData } from '@/lib/mock-data';

interface TVChartProps {
  coin: string;
}

export interface TVChartHandle {
  takeScreenshot: () => HTMLCanvasElement | null;
}

const TVChart = forwardRef<TVChartHandle, TVChartProps>(({ coin }, ref) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 500,
      layout: {
        background: { color: '#222222' },
        textColor: 'rgba(238, 238, 238, 0.9)',
      },
      grid: {
        vertLines: { color: 'rgba(70, 70, 70, 0.5)' },
        horzLines: { color: 'rgba(70, 70, 70, 0.5)' },
      },
      crosshair: {
        mode: 1, // Magnet
      },
      rightPriceScale: {
        borderColor: 'rgba(197, 203, 206, 0.8)',
      },
      timeScale: {
        borderColor: 'rgba(197, 203, 206, 0.8)',
      },
    });

    chartRef.current = chart;

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#29ABE2', // Primary color
      downColor: '#F44336', // Contrasting red for down candles
      borderDownColor: '#F44336',
      borderUpColor: '#29ABE2',
      wickDownColor: '#F44336',
      wickUpColor: '#29ABE2',
    });

    seriesRef.current = candleSeries;

    const data = generateCandlestickData();
    candleSeries.setData(data as CandlestickData<Time>[]);
    
    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (seriesRef.current) {
      // In a real app, you would fetch new data for the new coin
      // For this demo, we generate new random data to simulate a change
      const newData = generateCandlestickData(100);
      seriesRef.current.setData(newData as CandlestickData<Time>[]);
      chartRef.current?.timeScale().fitContent();
    }
  }, [coin]);

  useImperativeHandle(ref, () => ({
    takeScreenshot: () => {
      return chartRef.current?.takeScreenshot() ?? null;
    },
  }));

  return <div ref={chartContainerRef} className="w-full h-[500px]" />;
});

TVChart.displayName = 'TVChart';

export default TVChart;
