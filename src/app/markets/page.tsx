
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { TrendingUp, Loader2, ArrowUp, ArrowDown, Bitcoin, Landmark, Activity, AreaChart, Percent, DollarSign } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface MarketData {
    id: string;
    name: string;
    type: 'Digital Crex' | 'Essensial' | 'Digital Stock';
    currency: string;
    price: number;
    change: number;
    volume: number;
    capital: number;
    chartData?: {v: number}[];
}

const formatCurrency = (value: number, currency: string, decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value || 0);
};

const formatCompact = (value: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        notation: 'compact',
        compactDisplay: 'short',
    }).format(value || 0);
};

const MarketTypeIcon = ({ type }: { type: MarketData['type'] }) => {
    switch (type) {
        case 'Digital Crex':
            return <Bitcoin className="w-5 h-5 text-orange-400" />;
        case 'Essensial':
            return <Landmark className="w-5 h-5 text-blue-500" />;
        case 'Digital Stock':
            return <Activity className="w-5 h-5 text-green-500" />;
        default:
            return null;
    }
};


function MarketCard({ asset }: { asset: MarketData }) {
    const isPositiveChange = asset.change >= 0;

    return (
        <Card className="hover:shadow-lg hover:border-primary/30 transition-all duration-300">
            <CardContent className="p-4 flex flex-col gap-4">
                {/* Header: Name, Icon, Type, Trade Button */}
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <MarketTypeIcon type={asset.type} />
                        <div>
                            <p className="font-bold text-lg text-foreground">{asset.name}</p>
                            <Badge variant="secondary" className="font-mono text-xs w-fit">{asset.type}</Badge>
                        </div>
                    </div>
                    <Button size="sm">Trade</Button>
                </div>

                {/* Body: Price, Chart, and All Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Price & Chart */}
                    <div className="md:col-span-1 flex flex-col justify-between">
                         <div>
                            <p className="text-sm text-muted-foreground">Price</p>
                            <p className="font-semibold text-2xl text-foreground">{formatCurrency(asset.price, asset.currency, asset.price < 1 ? 4 : 2)}</p>
                        </div>
                        <div className="h-12 w-full mt-2">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={asset.chartData}>
                                    <Line 
                                        type="monotone" 
                                        dataKey="v" 
                                        stroke={isPositiveChange ? "hsl(var(--primary))" : "hsl(var(--destructive))"} 
                                        strokeWidth={2} 
                                        dot={false} 
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Financial Details */}
                    <div className="md:col-span-2 grid grid-cols-2 gap-4">
                        <div className="bg-muted/50 p-3 rounded-lg">
                            <p className="text-sm text-muted-foreground flex items-center gap-1"><Percent className="w-3 h-3" /> 24h Change</p>
                            <p className={cn(
                                "font-semibold text-lg flex items-center gap-1",
                                isPositiveChange ? 'text-green-500' : 'text-red-500'
                            )}>
                                {isPositiveChange ? <ArrowUp className="w-4 h-4"/> : <ArrowDown className="w-4 h-4"/>}
                                {asset.change.toFixed(2)}%
                            </p>
                        </div>
                         <div className="bg-muted/50 p-3 rounded-lg">
                            <p className="text-sm text-muted-foreground flex items-center gap-1"><AreaChart className="w-3 h-3" /> 24h Volume</p>
                            <p className="font-semibold text-lg text-foreground">{formatCompact(asset.volume, asset.currency)}</p>
                        </div>
                         <div className="bg-muted/50 p-3 rounded-lg col-span-2">
                            <p className="text-sm text-muted-foreground flex items-center gap-1"><DollarSign className="w-3 h-3" /> Market Cap</p>
                            <p className="font-semibold text-lg text-foreground">{formatCompact(asset.capital, asset.currency)}</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function MarketsPage() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const marketsRef = ref(db, 'markets');
    const unsubscribe = onValue(marketsRef, (snapshot) => {
        if (snapshot.exists()){
            const markets: MarketData[] = Object.entries(snapshot.val()).map(([id, doc]) => {
                const data = doc as Omit<MarketData, 'id'>;
                const chartData = Array.from({length: 20}, () => ({ v: Math.random() * 100 }));

                return {
                    id: id,
                    name: data.name,
                    type: data.type,
                    currency: data.currency || 'USD',
                    price: data.price || 0,
                    change: data.change || 0,
                    volume: data.volume || 0,
                    capital: data.capital || 0,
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

  const renderMarketList = (data: MarketData[]) => {
      if (data.length === 0) {
        return (
            <div className="text-center py-16 text-muted-foreground">
                <h3 className="text-xl font-semibold">No markets in this category.</h3>
            </div>
        );
      }

      return (
        <div className="space-y-4">
            {data.map((asset) => (
                <MarketCard key={asset.id} asset={asset} />
            ))}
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
            <CardHeader>
                <Tabs defaultValue="all" className="w-full">
                    <TabsList className="bg-muted p-1 h-auto rounded-lg grid grid-cols-2 sm:grid-cols-4">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="digital_crex">Digital Crex</TabsTrigger>
                        <TabsTrigger value="essensial">Essensial</TabsTrigger>
                        <TabsTrigger value="digital_stock">Digital Stock</TabsTrigger>
                    </TabsList>
                    <CardContent className="p-0 mt-6">
                        {loading ? (
                            <div className="flex justify-center items-center h-96">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : (
                            <>
                                <TabsContent value="all">
                                    {renderMarketList(marketData)}
                                </TabsContent>
                                <TabsContent value="digital_crex">
                                    {renderMarketList(marketData.filter(m => m.type === 'Digital Crex'))}
                                </TabsContent>
                                 <TabsContent value="essensial">
                                    {renderMarketList(marketData.filter(m => m.type === 'Essensial'))}
                                 </TabsContent>
                                 <TabsContent value="digital_stock">
                                    {renderMarketList(marketData.filter(m => m.type === 'Digital Stock'))}
                                 </TabsContent>
                            </>
                        )}
                    </CardContent>
                </Tabs>
            </CardHeader>
        </Card>
      </div>
    </div>
  );
}
