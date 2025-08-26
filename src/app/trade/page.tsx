
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronDown, CandlestickChart as CandlestickChartIcon } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, ComposedChart, Bar, Candlestick } from 'recharts';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Image from 'next/image';

// Demo data for the candlestick chart
const data = [
    { time: '06:00', price: [1.056, 1.058, 1.055, 1.057] },
    { time: '07:00', price: [1.057, 1.059, 1.056, 1.058] },
    { time: '08:00', price: [1.058, 1.058, 1.054, 1.055] },
    { time: '09:00', price: [1.055, 1.057, 1.054, 1.056] },
    { time: '10:00', price: [1.056, 1.059, 1.055, 1.058] },
    { time: '11:00', price: [1.058, 1.058, 1.053, 1.054] },
    { time: '12:00', price: [1.054, 1.055, 1.052, 1.053] },
];

export default function TradePage() {
    const router = useRouter();

    return (
        <div className="flex flex-col h-screen bg-background text-foreground">
            {/* Header */}
            <header className="flex items-center p-4 border-b">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex items-center gap-2 ml-4">
                     <Image src="https://flagcdn.com/w40/eu.png" width={24} height={24} alt="EU Flag" className="rounded-full" />
                     <Image src="https://flagcdn.com/w40/us.png" width={24} height={24} alt="US Flag" className="rounded-full" />
                    <h1 className="text-xl font-bold">EURUSD</h1>
                </div>
            </header>

            {/* Chart Controls */}
            <div className="flex items-center gap-4 p-4 border-b">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="flex items-center gap-1">
                            M15 <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>M5</DropdownMenuItem>
                        <DropdownMenuItem>M15</DropdownMenuItem>
                        <DropdownMenuItem>H1</DropdownMenuItem>
                        <DropdownMenuItem>D1</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="flex items-center gap-1">
                            <CandlestickChartIcon className="h-4 w-4" /> Candles <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>Candles</DropdownMenuItem>
                        <DropdownMenuItem>Line</DropdownMenuItem>
                        <DropdownMenuItem>Bars</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Chart */}
            <main className="flex-1 flex flex-col p-4">
                <div className="w-full h-full">
                    <ResponsiveContainer width="100%" height="100%">
                         <ComposedChart data={data} margin={{ top: 0, right: 0, left: -40, bottom: 0 }}>
                            <XAxis dataKey="time" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <YAxis orientation="right" domain={['dataMin - 0.001', 'dataMax + 0.001']} tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => value.toFixed(5)} />
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <Candlestick dataKey="price" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" isAnimationActive={false} />
                             {/* Custom candle colors */}
                            {data.map((entry, index) => {
                                const isBullish = entry.price[3] >= entry.price[0];
                                return (
                                <Bar
                                    key={`bar-${index}`}
                                    dataKey="price"
                                    fill={isBullish ? '#2ecc71' : '#e74c3c'} // green for bullish, red for bearish
                                    shape={<rect />} // Use a simple rect shape, styling is done by fill
                                    barSize={10}
                                    data={[{ ...entry, fill: isBullish ? '#2ecc71' : '#e74c3c' }]} // Pass color in data
                                />
                                );
                            })}
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </main>

            {/* Footer with Buy/Sell buttons */}
            <footer className="grid grid-cols-2 gap-4 p-4 border-t">
                <Button className="h-14 bg-red-600 hover:bg-red-700 text-white rounded-lg flex flex-col">
                    <span className="text-xs">SELL</span>
                    <span className="text-lg font-bold">1.05335</span>
                </Button>
                <Button className="h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex flex-col">
                    <span className="text-xs">BUY</span>
                    <span className="text-lg font-bold">1.05345</span>
                </Button>
            </footer>
        </div>
    );
}

// Custom shape for Candlestick to control colors
const CustomCandle = (props: any) => {
  const { x, y, width, height, low, high, open, close } = props;
  const isBullish = close >= open;
  const color = isBullish ? '#2ecc71' : '#e74c3c';

  return (
    <g>
      <line x1={x + width / 2} y1={low} x2={x + width / 2} y2={high} stroke={color} />
      <rect x={x} y={isBullish ? close : open} width={width} height={Math.abs(open - close)} fill={color} />
    </g>
  );
};
