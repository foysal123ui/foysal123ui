
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Star, TrendingUp, Loader2, ArrowUp, ArrowDown, Bitcoin, Landmark, Activity, Store } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';

interface MarketData {
    id: string;
    name: string;
    icon: string;
    capital: number;
    type: 'Crypto' | 'Forex' | 'Stock';
    price: number;
    change: number;
    volume: number;
    chartData: {v: number}[];
}

const formatCurrency = (value: number, decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
};

const formatCompact = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
    }).format(value);
};

const MarketIcon = ({ type }: { type: MarketData['type'] }) => {
    switch(type) {
        case 'Crypto': return <Bitcoin className="w-8 h-8 text-orange-400" />;
        case 'Forex': return <Landmark className="w-8 h-8 text-blue-500" />;
        case 'Stock': return <Activity className="w-8 h-8 text-green-500" />;
        default: return <Store className="w-8 h-8 text-muted-foreground" />;
    }
};

export default function MarketsPage() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const marketsRef = ref(db, 'markets');
    const unsubscribe = onValue(marketsRef, (snapshot) => {
        if (snapshot.exists()){
            const markets: MarketData[] = Object.entries(snapshot.val()).map(([id, doc]) => {
                const data = doc as Omit<MarketData, 'id'>;
                const capital = data.capital || 0;
                
                // Create some random chart data and financial metrics for visual effect
                const chartData = Array.from({length: 20}, () => ({ v: Math.random() * 100 }));
                const change = (Math.random() - 0.5) * 10; // Random change between -5% and +5%
                const price = capital / 10000 * (1 + (Math.random() - 0.5) * 0.2); // Price derived from capital with some randomness
                const volume = capital * (Math.random() * 0.1 + 0.95);

                return {
                    id: id,
                    name: data.name,
                    icon: data.icon,
                    capital: capital,
                    type: data.type,
                    price,
                    change,
                    volume,
                    chartData,
                } as MarketData
            });
            setMarketData(markets);
        } else {
            setMarketData([]);
        }
        setLoading(false);
    }, (error) => {
        console.error("Error fetching markets: ", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const renderMarketTable = (data: MarketData[]) => {
      if (data.length === 0) {
        return (
            <div className="text-center py-16 text-muted-foreground">
                <h3 className="text-xl font-semibold">No markets in this category.</h3>
            </div>
        );
      }

      return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow className="border-b-0">
                        <TableHead className="w-[250px]">Asset</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>24h Change</TableHead>
                        <TableHead>24h Volume</TableHead>
                        <TableHead>Market Cap</TableHead>
                        <TableHead className="w-[120px]">Last 24h</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((asset) => (
                        <TableRow key={asset.id} className="hover:bg-muted/50 cursor-pointer">
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-muted">
                                      <MarketIcon type={asset.type} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-base text-foreground">{asset.name}</p>
                                        <p className="text-muted-foreground text-sm">{asset.type}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="font-medium text-foreground">{formatCurrency(asset.price, asset.price < 1 ? 4 : 2)}</TableCell>
                            <TableCell className={asset.change >= 0 ? 'text-green-500' : 'text-red-500'}>
                                <div className="flex items-center gap-1 font-medium">
                                    {asset.change >= 0 ? <ArrowUp className="w-3 h-3"/> : <ArrowDown className="w-3 h-3"/>}
                                    {asset.change.toFixed(2)}%
                                </div>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{formatCurrency(asset.volume, 0)}</TableCell>
                            <TableCell className="text-muted-foreground">{formatCompact(asset.capital)}</TableCell>
                            <TableCell>
                                <div className="h-10 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={asset.chartData}>
                                            <Line type="monotone" dataKey="v" stroke={asset.change >= 0 ? "#22c55e" : "#ef4444"} strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline">Trade</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      )
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto py-6 px-4 md:px-6 pb-24 md:pb-8">
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shadow-sm">
                <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">Markets</h1>
                <p className="text-muted-foreground">Explore real-time market data and discover trading opportunities.</p>
            </div>
        </div>
        
        <Card className="shadow-sm">
            <CardContent className="p-0">
                <Tabs defaultValue="all" className="w-full">
                <div className="p-4 border-b">
                    <TabsList className="bg-muted p-1 h-auto rounded-lg">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="favorites"> <Star className="w-4 h-4 mr-2" /> Watchlist</TabsTrigger>
                        <TabsTrigger value="crypto">Crypto</TabsTrigger>
                        <TabsTrigger value="forex">Forex</TabsTrigger>
                        <TabsTrigger value="stock">Stock</TabsTrigger>
                    </TabsList>
                </div>
                
                 {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : (
                    <>
                        <TabsContent value="all">
                            {renderMarketTable(marketData)}
                        </TabsContent>
                        <TabsContent value="crypto">
                            {renderMarketTable(marketData.filter(m => m.type === 'Crypto'))}
                        </TabsContent>
                         <TabsContent value="forex">
                            {renderMarketTable(marketData.filter(m => m.type === 'Forex'))}
                        </TabsContent>
                         <TabsContent value="stock">
                            {renderMarketTable(marketData.filter(m => m.type === 'Stock'))}
                        </TabsContent>
                        <TabsContent value="favorites">
                            <div className="text-center py-16 text-muted-foreground">
                                <Star className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                                <h3 className="text-xl font-semibold">Your watchlist is empty.</h3>
                                <p>Add assets to your watchlist to track them here.</p>
                            </div>
                        </TabsContent>
                    </>
                )}
                </Tabs>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
