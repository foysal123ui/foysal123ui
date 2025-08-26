
"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronDown, CandlestickChart as CandlestickChartIcon, Loader2, Bitcoin, Landmark, Activity, Check, ChevronLeft, ChevronRight } from 'lucide-react';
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
    priceHistory: Record<string, CandleData>;
}

interface CandleData {
    open: number;
    high: number;
    low: number;
    close: number;
    timestamp: number;
}

const CustomCandle = (props: any) => {
  const { x, y, width, height, payload, yAxisDomain } = props;
  if (!payload || !payload.open || !payload.close || !payload.high || !payload.low) return null;

  const { open, high, low, close } = payload;
  const isBullish = close >= open;
  const color = isBullish ? 'hsl(142.1, 76.2%, 41.2%)' : 'hsl(350, 83%, 58%)'; // green-500, red-500

  const yRange = yAxisDomain[1] - yAxisDomain[0];
  
  const getY = (price:number) => y + height * (yAxisDomain[1] - price) / yRange;

  const bodyY = isBullish ? getY(close) : getY(open);
  const bodyHeight = Math.max(1, Math.abs(getY(open) - getY(close)));

  return (
    <g>
      <line x1={x + width / 2} y1={getY(high)} x2={x + width / 2} y2={getY(low)} stroke={color} strokeWidth={1}/>
      <rect x={x} y={bodyY} width={width} height={bodyHeight} fill={color} />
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
    const [chartData, setChartData] = useState<CandleData[]>([]);
    const [loading, setLoading] = useState(true);
    const [yAxisDomain, setYAxisDomain] = useState<[number, number]>([0, 0]);
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (chartContainerRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = chartContainerRef.current;
                setCanScrollLeft(scrollLeft > 0);
                setCanScrollRight(scrollLeft < scrollWidth - clientWidth -1);
            }
        };

        const container = chartContainerRef.current;
        if (container) {
            container.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll(); // Initial check
        }

        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll);
            }
        };
    }, [chartData]); // Re-attach listener if chartData changes


    useEffect(() => {
        if (!marketId) return;
        setLoading(true);
        const marketRef = ref(db, `markets/${marketId}`);
        const unsubscribe = onValue(marketRef, (snapshot) => {
            if (snapshot.exists()) {
                const marketData = { id: snapshot.key, ...snapshot.val() };
                setMarket(marketData);

                if (marketData.priceHistory) {
                    const history: CandleData[] = Object.values(marketData.priceHistory).sort((a,b) => a.timestamp - b.timestamp);
                    setChartData(history);
                    if (history.length > 0) {
                        const prices = history.flatMap(d => [d.high, d.low]);
                        const minPrice = Math.min(...prices);
                        const maxPrice = Math.max(...prices);
                        const padding = (maxPrice - minPrice) * 0.1;
                        setYAxisDomain([minPrice - padding, maxPrice + padding]);
                    }
                } else {
                     setChartData([]);
                }

            } else {
                console.error("Market not found");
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
    }, [marketId, router, allMarkets.length]);

    const scrollChart = (direction: 'left' | 'right') => {
        if (chartContainerRef.current) {
            const scrollAmount = chartContainerRef.current.clientWidth / 2;
            chartContainerRef.current.scrollBy({ 
                left: direction === 'left' ? -scrollAmount : scrollAmount, 
                behavior: 'smooth' 
            });
        }
    };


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
            <header className="flex items-center justify-between p-4 border-b flex-shrink-0">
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
             <div className="flex items-center justify-between gap-4 p-4 border-b flex-shrink-0">
                <Button variant="ghost" size="icon" onClick={() => scrollChart('left')} disabled={!canScrollLeft}>
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => scrollChart('right')} disabled={!canScrollRight}>
                    <ChevronRight className="h-5 w-5" />
                </Button>
            </div>

            {/* Chart */}
            <main className="flex-1 flex flex-col p-4 overflow-hidden">
                 <div ref={chartContainerRef} className="w-full h-full overflow-x-auto" style={{ scrollBehavior: 'smooth' }}>
                    <div className="h-full" style={{ minWidth: chartData.length * 12 }}>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={chartData} margin={{ top: 5, right: 5, left: -40, bottom: 5 }}>
                                <XAxis 
                                    dataKey="timestamp" 
                                    tickLine={false} 
                                    axisLine={false} 
                                    stroke="hsl(var(--muted-foreground))" 
                                    fontSize={12} 
                                    tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    interval="preserveStartEnd"
                                />
                                <YAxis 
                                    orientation="right" 
                                    domain={yAxisDomain}
                                    tickLine={false} 
                                    axisLine={false} 
                                    stroke="hsl(var(--muted-foreground))" 
                                    fontSize={12} 
                                    tickFormatter={(value) => (typeof value === 'number' ? value.toFixed(market.price < 1 ? 5 : 2) : '')}
                                    allowDataOverflow={true}
                                />
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <Bar dataKey="close" shape={<CustomCandle yAxisDomain={yAxisDomain} />} isAnimationActive={false} barSize={8} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            <p>No chart data available for this market yet.</p>
                        </div>
                    )}
                    </div>
                </div>
            </main>

            {/* Footer with Buy/Sell buttons */}
            <footer className="grid grid-cols-2 gap-4 p-4 border-t flex-shrink-0">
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
