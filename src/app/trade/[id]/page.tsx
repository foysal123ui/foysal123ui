
"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronDown, CandlestickChart as CandlestickChartIcon, Loader2, Bitcoin, Landmark, Activity, Check } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, ComposedChart, Bar } from 'recharts';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';
import Link from 'next/link';

interface MarketData {
    id: string;
    name: string;
    type: 'Digital Crex' | 'Essensial' | 'Digital Stock';
    price: number;
    currency: string;
}

// Demo data for the candlestick chart
const data = [
    { time: '06:00', price: [1.056, 1.058, 1.055, 1.057] }, // [open, high, low, close]
    { time: '07:00', price: [1.057, 1.059, 1.056, 1.058] },
    { time: '08:00', price: [1.058, 1.055, 1.054, 1.055] },
    { time: '09:00', price: [1.055, 1.057, 1.054, 1.056] },
    { time: '10:00', price: [1.056, 1.059, 1.055, 1.058] },
    { time: '11:00', price: [1.058, 1.054, 1.053, 1.054] },
    { time: '12:00', price: [1.054, 1.053, 1.052, 1.053] },
];

const CustomCandle = (props: any) => {
  const { x, y, width, height, payload } = props;
  if (!payload || !payload.price) return null;
  
  const [open, high, low, close] = payload.price;
  const isBullish = close >= open;
  const color = isBullish ? 'hsl(var(--primary))' : 'hsl(var(--destructive))';

  const yAxisDomain = [1.052, 1.060];
  const yRange = yAxisDomain[1] - yAxisDomain[0];
  
  const getY = (price:number) => y + height * (yAxisDomain[1] - price) / yRange;

  const bodyHeight = Math.abs(getY(open) - getY(close));

  return (
    <g>
      <line x1={x + width / 2} y1={getY(high)} x2={x + width / 2} y2={getY(low)} stroke={color} strokeWidth={1}/>
      <rect x={x} y={isBullish ? getY(close) : getY(open)} width={width} height={bodyHeight} fill={color} />
    </g>
  );
};

const MarketTypeIcon = ({ type, className = "w-6 h-6" }: { type: MarketData['type'], className?: string }) => {
    switch (type) {
        case 'Digital Crex':
            return <Bitcoin className={`${className} text-orange-400`} />;
        case 'Essensial':
            return <Landmark className={`${className} text-blue-500`} />;
        case 'Digital Stock':
            return <Activity className={`${className} text-green-500`} />;
        default:
            return null;
    }
};

const formatCurrency = (value: number, currency: string, decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value || 0);
};


export default function TradePage() {
    const router = useRouter();
    const params = useParams();
    const marketId = params.id as string;
    
    const [market, setMarket] = useState<MarketData | null>(null);
    const [allMarkets, setAllMarkets] = useState<MarketData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!marketId) return;
        setLoading(true);
        const marketRef = ref(db, `markets/${marketId}`);
        const unsubscribe = onValue(marketRef, (snapshot) => {
            if (snapshot.exists()) {
                setMarket({ id: snapshot.key, ...snapshot.val() });
            } else {
                console.error("Market not found");
                 // Optionally redirect to a default market or a 404 page
                if (allMarkets.length > 0) {
                    router.push(`/trade/${allMarkets[0].id}`);
                }
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching market data: ", error);
            setLoading(false);
        });

        const allMarketsRef = ref(db, 'markets');
        const unsubscribeAll = onValue(allMarketsRef, (snapshot) => {
            if (snapshot.exists()) {
                 const marketsData: MarketData[] = Object.entries(snapshot.val()).map(([id, data]) => ({
                    id,
                    ...(data as Omit<MarketData, 'id'>)
                }));
                setAllMarkets(marketsData);
            }
        });

        return () => {
            unsubscribe();
            unsubscribeAll();
        }
    }, [marketId, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-background text-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!market) {
        return (
            <div className="flex flex-col gap-4 items-center justify-center h-screen bg-background text-foreground">
                <p className="text-xl font-semibold">Market not found.</p>
                <p className="text-muted-foreground">The market you are looking for does not exist or has been removed.</p>
                <Button onClick={() => router.push('/markets')}>Explore Other Markets</Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-background text-foreground">
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => router.push('/markets')}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <MarketTypeIcon type={market.type} />
                        <h1 className="text-xl font-bold">{market.name}</h1>
                    </div>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">Change Market</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64" align="end">
                        <DropdownMenuLabel>Select a Market</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                           {allMarkets.map((m) => (
                               <Link href={`/trade/${m.id}`} key={m.id}>
                                   <DropdownMenuItem className="flex justify-between items-center cursor-pointer p-2">
                                       <div className="flex items-center gap-2">
                                           <MarketTypeIcon type={m.type} className="w-5 h-5" />
                                           <span className="font-medium">{m.name}</span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                          <span className="text-muted-foreground font-mono text-sm">{formatCurrency(m.price, m.currency, m.price < 1 ? 4 : 2)}</span>
                                          {m.id === marketId && <Check className="w-4 h-4 text-primary" />}
                                       </div>
                                   </DropdownMenuItem>
                               </Link>
                           ))}
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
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
                            <YAxis orientation="right" domain={['dataMin - 0.001', 'dataMax + 0.001']} tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => (typeof value === 'number' ? value.toFixed(5) : '')} />
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <Bar dataKey="price" shape={<CustomCandle />} isAnimationActive={false}>
                            </Bar>
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </main>

            {/* Footer with Buy/Sell buttons */}
            <footer className="grid grid-cols-2 gap-4 p-4 border-t">
                <Button className="h-14 bg-red-600 hover:bg-red-700 text-white rounded-lg text-lg font-bold">
                    SELL
                </Button>
                <Button className="h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg font-bold">
                    BUY
                </Button>
            </footer>
        </div>
    );
}

    