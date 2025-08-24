
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, TrendingUp, Loader2 } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface MarketData {
    id: string;
    name: string;
    description: string;
    logoUrl: string;
    capital: number;
    type: string;
    change: number;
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


export default function MarketsPage() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const marketsCollection = collection(db, 'markets');
    const unsubscribe = onSnapshot(marketsCollection, (querySnapshot) => {
        const markets: MarketData[] = querySnapshot.docs.map(doc => {
            const data = doc.data();
            // Create some random chart data for visual effect
            const chartData = Array.from({length: 7}, () => ({ v: Math.floor(Math.random() * 10) + 1 }));
            const change = (Math.random() - 0.5) * 2; // Random change between -1 and 1

            return {
                id: doc.id,
                name: data.name,
                description: data.description,
                logoUrl: data.logoUrl,
                capital: data.capital,
                type: data.type,
                chartData,
                change,
            } as MarketData
        });
        setMarketData(markets);
        setLoading(false);
    }, (error) => {
        console.error("Error fetching markets: ", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto py-6 px-4 md:px-6 pb-24 md:pb-8">
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-foreground">Market Section</h1>
                <p className="text-muted-foreground text-sm">Explore real-time market data and trends.</p>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Select defaultValue="agency">
            <SelectTrigger className="w-full">
              <div>
                <p className="text-xs text-muted-foreground">MARKET TYPE</p>
                <SelectValue placeholder="Select market type" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="agency">Agency</SelectItem>
              <SelectItem value="bank">Bank</SelectItem>
              <SelectItem value="social">Social Group</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="london">
            <SelectTrigger className="w-full">
              <div>
                 <p className="text-xs text-muted-foreground">ACTIVITY TIME</p>
                <SelectValue placeholder="Select activity time" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tokyo">🇯🇵 Tokyo</SelectItem>
              <SelectItem value="london">🇬🇧 London</SelectItem>
              <SelectItem value="new-york">🇺🇸 New York</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="popular" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto no-scrollbar bg-transparent p-0 border-b rounded-none mb-4">
            <TabsTrigger value="favorites" className="shrink-0">Favorites (0)</TabsTrigger>
            <TabsTrigger value="popular" className="shrink-0">Popular</TabsTrigger>
            <TabsTrigger value="top-movers" className="shrink-0">Top Movers</TabsTrigger>
            <TabsTrigger value="majors" className="shrink-0">Majors</TabsTrigger>
            <TabsTrigger value="metals" className="shrink-0">Metals</TabsTrigger>
          </TabsList>
          
          <TabsContent value="popular">
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : marketData.length === 0 ? (
                 <div className="text-center py-16 text-muted-foreground">
                    <h3 className="text-xl font-semibold">No markets found.</h3>
                    <p>The admin has not added any markets yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                {marketData.map((asset) => (
                    <Card key={asset.id} className="bg-card shadow-sm hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex-shrink-0 flex -space-x-2">
                           <img src={asset.logoUrl} alt={`${asset.name} logo`} className="w-8 h-8 rounded-full border-2 border-background object-cover bg-muted" />
                        </div>
                        <div className="flex-1 grid grid-cols-3 items-center gap-2">
                        <div className="col-span-1">
                            <p className="font-bold text-base">{asset.name}</p>
                            <p className="text-muted-foreground text-sm truncate">{asset.description}</p>
                        </div>
                        <div className="col-span-1 text-right">
                            <p className="font-semibold text-base">{formatCurrency(asset.capital, 2)}</p>
                            <p className={`font-medium text-sm ${asset.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)}%
                            </p>
                        </div>
                        <div className="col-span-1 h-10 -mr-4">
                            <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={asset.chartData}>
                                <Line 
                                type="monotone" 
                                dataKey="v" 
                                stroke={asset.change >= 0 ? "#22c55e" : "#ef4444"}
                                strokeWidth={2} 
                                dot={false}
                                />
                            </LineChart>
                            </ResponsiveContainer>
                        </div>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            )}
          </TabsContent>
          <TabsContent value="favorites">
            <div className="text-center py-16 text-muted-foreground">
              <Star className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">Your watchlist is empty.</h3>
              <p>Add assets to your watchlist to track them here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

    