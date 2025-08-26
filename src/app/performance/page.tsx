
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, ArrowLeft, Loader2, ArrowUp, ArrowDown, Bitcoin, Landmark, Activity, TrendingUp, DollarSign } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from 'firebase/auth';
import { ref, onValue, update, get } from 'firebase/database';
import { auth, db } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Position {
    id: string;
    marketId: string;
    marketName: string;
    marketType: 'Digital Crex' | 'Essensial' | 'Digital Stock';
    buyPrice: number;
    amountUSD: number;
    status: 'OPEN' | 'CLOSED';
    openedAt: string;
    closedAt?: string;
    closePrice?: number;
}

interface Market {
    id: string;
    price: number;
    currency: string;
}

const MarketTypeIcon = ({ type, className = "w-10 h-10" }: { type: Position['marketType'], className?: string }) => {
    switch (type) {
        case 'Digital Crex':
            return <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center"><Bitcoin className={`${className} text-orange-500`} /></div>;
        case 'Essensial':
            return <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center"><Landmark className={`${className} text-blue-500`} /></div>;
        case 'Digital Stock':
            return <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center"><Activity className={`${className} text-green-500`} /></div>;
        default:
            return null;
    }
};

const formatCurrency = (value: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(value || 0);
};

export default function PerformancePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [markets, setMarkets] = useState<Record<string, Market>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [isClosing, setIsClosing] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const positionsRef = ref(db, `positions/${currentUser.uid}`);
        const marketsRef = ref(db, 'markets');

        onValue(positionsRef, (snapshot) => {
          const data: Position[] = [];
          if (snapshot.exists()) {
            snapshot.forEach(child => {
              data.push({ id: child.key!, ...child.val() });
            });
          }
          setPositions(data.filter(p => p.status === 'OPEN').reverse());
          setLoading(false);
        });

        onValue(marketsRef, (snapshot) => {
          if (snapshot.exists()) {
            setMarkets(snapshot.val());
          }
        });

      } else {
        router.push('/login');
      }
    });

    return () => unsubscribeAuth();
  }, [router]);

  const handleClosePosition = async (position: Position) => {
     if (!user || !markets[position.marketId]) return;

     setIsClosing(position.id);
     const currentPrice = markets[position.marketId].price;
     const pnl = ((currentPrice - position.buyPrice) / position.buyPrice) * position.amountUSD;
     const returnValue = position.amountUSD + pnl;

     try {
        // Update user balance
        const userRef = ref(db, `users/${user.uid}`);
        const snapshot = await get(userRef);

        if (snapshot.exists()) {
            const currentBalance = snapshot.val().balance || 0;
            await update(userRef, { balance: currentBalance + returnValue });

            // Update position status
            const positionRef = ref(db, `positions/${user.uid}/${position.id}`);
            await update(positionRef, {
                status: 'CLOSED',
                closePrice: currentPrice,
                closedAt: new Date().toISOString(),
                pnl: pnl,
            });

            toast({ title: "Position Closed", description: `Returned ${formatCurrency(returnValue)} to your main balance.` });
        } else {
             toast({ title: "Error", description: "User data not found.", variant: "destructive" });
        }
     } catch(error) {
        console.error("Error closing position:", error);
        toast({ title: "Error", description: "Failed to close position.", variant: "destructive" });
     } finally {
        setIsClosing(null);
     }
  };

  const calculatePnl = (position: Position) => {
    const market = markets[position.marketId];
    if (!market) return { pnl: 0, pnlPercentage: 0 };
    const pnl = ((market.price - position.buyPrice) / position.buyPrice) * position.amountUSD;
    const pnlPercentage = (pnl / position.amountUSD) * 100;
    return { pnl, pnlPercentage };
  };

  const totalPortfolioValue = positions.reduce((acc, pos) => acc + pos.amountUSD, 0);
  const overallPnl = positions.reduce((acc, pos) => acc + calculatePnl(pos).pnl, 0);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto py-6 px-4 md:px-6 pb-24 md:pb-8">
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">Portfolio</h1>
                <p className="text-muted-foreground">Review your open positions and overall performance.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(totalPortfolioValue)}</div>
                    <p className="text-xs text-muted-foreground">Total amount invested in open positions.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall P/L</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className={cn("text-2xl font-bold", overallPnl >= 0 ? 'text-green-500' : 'text-red-500')}>{formatCurrency(overallPnl)}</div>
                    <p className="text-xs text-muted-foreground">Unrealized profit & loss from open positions.</p>
                </CardContent>
            </Card>
        </div>
        
        {loading ? (
            <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>
        ) : positions.length === 0 ? (
             <Card className="shadow-sm">
                <CardContent className="p-0">
                    <div className="text-center py-24 text-muted-foreground">
                        <Briefcase className="w-16 h-16 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold">No Open Positions.</h3>
                        <p>Go to the trade page to open your first position.</p>
                    </div>
                </CardContent>
            </Card>
        ) : (
            <div className="space-y-4">
                {positions.map(pos => {
                    const { pnl, pnlPercentage } = calculatePnl(pos);
                    const isProfitable = pnl >= 0;
                    const currentPrice = markets[pos.marketId]?.price || 0;
                    const currency = markets[pos.marketId]?.currency || 'USD';

                    return (
                        <Card key={pos.id} className="shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <MarketTypeIcon type={pos.marketType} />
                                        <div>
                                            <CardTitle>{pos.marketName}</CardTitle>
                                            <CardDescription>Invested: {formatCurrency(pos.amountUSD)}</CardDescription>
                                        </div>
                                    </div>
                                    <div className={cn("flex items-center gap-2 text-lg font-bold", isProfitable ? 'text-green-500' : 'text-red-500')}>
                                        {isProfitable ? <ArrowUp /> : <ArrowDown />}
                                        {pnlPercentage.toFixed(2)}%
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                                    <div className="p-3 rounded-lg bg-muted">
                                        <p className="text-muted-foreground">Buy Price</p>
                                        <p className="font-semibold">{formatCurrency(pos.buyPrice, currency, pos.buyPrice < 1 ? 4 : 2)}</p>
                                    </div>
                                     <div className="p-3 rounded-lg bg-muted">
                                        <p className="text-muted-foreground">Current Price</p>
                                        <p className="font-semibold">{formatCurrency(currentPrice, currency, currentPrice < 1 ? 4 : 2)}</p>
                                    </div>
                                    <div className="p-3 rounded-lg bg-muted">
                                        <p className="text-muted-foreground">P/L</p>
                                        <p className={cn("font-semibold", isProfitable ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>{formatCurrency(pnl)}</p>
                                    </div>
                                     <div className="p-3 rounded-lg bg-muted">
                                        <p className="text-muted-foreground">Opened</p>
                                        <p className="font-semibold">{new Date(pos.openedAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <Button className="w-full" variant="destructive" onClick={() => handleClosePosition(pos)} disabled={isClosing === pos.id}>
                                    {isClosing === pos.id && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Close Position & Take {formatCurrency(pos.amountUSD + pnl)}
                                </Button>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        )}
      </div>
    </div>
  );

    