
"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronDown, CandlestickChart as CandlestickChartIcon, Loader2, Bitcoin, Landmark, Activity, Check, ChevronLeft, ChevronRight, Wallet, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, ComposedChart, Bar } from 'recharts';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { ref, onValue, update, push } from 'firebase/database';
import { db, auth } from '@/lib/firebase';
import Link from 'next/link';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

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

interface UserData {
    balance: number;
}

const CustomCandle = (props: any) => {
  const { x, y, width, height, payload, yAxisDomain } = props;
  if (!payload || !payload.open || !payload.close || !payload.high || !payload.low) return null;

  const { open, high, low, close } = payload;
  const isBullish = close >= open;
  const color = isBullish ? 'hsl(142.1, 76.2%, 41.2%)' : 'hsl(350, 83%, 58%)';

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
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [tradeAmount, setTradeAmount] = useState('');
    const [isTradeDialogOpen, setIsTradeDialogOpen] = useState(false);
    const [tradeType, setTradeType] = useState<'BUY' | 'SELL' | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userRef = ref(db, `users/${currentUser.uid}`);
                onValue(userRef, (snapshot) => {
                    if (snapshot.exists()) {
                        setUserData(snapshot.val());
                    }
                });
            } else {
                router.push('/login');
            }
        });

        return () => unsubscribeAuth();
    }, [router]);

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
            handleScroll();
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll);
            }
        };
    }, [chartData]);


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
            chartContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };
    
    const openTradeDialog = (type: 'BUY' | 'SELL') => {
        setTradeType(type);
        setIsTradeDialogOpen(true);
    };

    const handleTradeConfirm = async () => {
        if (!user || !userData || !market || !tradeAmount) return;

        const amount = parseFloat(tradeAmount);
        if (isNaN(amount) || amount <= 0) {
            toast({ title: "Error", description: "Please enter a valid amount.", variant: "destructive" });
            return;
        }

        if (tradeType === 'BUY') {
            if (userData.balance < amount) {
                toast({ title: "Error", description: "Insufficient balance.", variant: "destructive" });
                return;
            }

            setIsProcessing(true);
            try {
                const newBalance = userData.balance - amount;
                const userRef = ref(db, `users/${user.uid}`);
                await update(userRef, { balance: newBalance });

                const positionRef = ref(db, `positions/${user.uid}`);
                const newPositionRef = push(positionRef);
                await update(newPositionRef, {
                    marketId: market.id,
                    marketName: market.name,
                    marketType: market.type,
                    buyPrice: market.price,
                    amountUSD: amount,
                    status: 'OPEN',
                    openedAt: new Date().toISOString(),
                });

                toast({ title: "Success", description: `Successfully bought ${formatCurrency(amount, 'USD')} of ${market.name}.` });
                setIsTradeDialogOpen(false);
                setTradeAmount('');
            } catch (error) {
                console.error("Trade error:", error);
                toast({ title: "Error", description: "Failed to complete trade.", variant: "destructive" });
            } finally {
                setIsProcessing(false);
            }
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
                <Button className="h-14 text-lg font-bold" variant="destructive" onClick={() => openTradeDialog('SELL')}>SELL</Button>
                <Button className="h-14 text-lg font-bold" variant="default" onClick={() => openTradeDialog('BUY')}>BUY</Button>
            </footer>

            <Dialog open={isTradeDialogOpen} onOpenChange={setIsTradeDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className={cn("flex items-center gap-2", tradeType === 'BUY' ? "text-green-500" : "text-red-500")}>
                            {tradeType === 'BUY' ? <TrendingUp/> : <TrendingDown />}
                            Confirm {tradeType} Order
                        </DialogTitle>
                        <DialogDescription>
                            You are about to place a {tradeType?.toLowerCase()} order for <strong>{market.name}</strong>.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                         <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-muted">
                            <span className="text-muted-foreground">Current Price</span>
                            <span className="font-bold">{formatCurrency(market.price, market.currency, market.price < 1 ? 4 : 2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm p-3 rounded-lg bg-muted">
                            <span className="text-muted-foreground flex items-center gap-2"><Wallet /> Your Balance</span>
                            <span className="font-bold">{formatCurrency(userData?.balance || 0, 'USD')}</span>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount" className="text-right">
                                Amount (USD)
                            </Label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="amount"
                                    type="number"
                                    placeholder="e.g., 100.00"
                                    value={tradeAmount}
                                    onChange={(e) => setTradeAmount(e.target.value)}
                                    className="pl-8"
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="secondary" disabled={isProcessing}>Cancel</Button>
                        </DialogClose>
                        <Button 
                            onClick={handleTradeConfirm} 
                            disabled={isProcessing || !tradeAmount || parseFloat(tradeAmount) <= 0}
                            className={cn(tradeType === 'BUY' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700')}
                        >
                            {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Confirm {tradeType}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
