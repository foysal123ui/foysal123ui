
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, TrendingUp, Star, BarChart2 } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Sparkline } from 'recharts';

const marketData = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: 'https://placehold.co/32x32/orange/white.png',
    price: 68234.56,
    change: 2.5,
    volume: 45.2, // in Billions
    marketCap: 1340, // in Billions
    chartData: [{v: 1}, {v: 5}, {v: 3}, {v: 6}, {v: 4}, {v: 8}, {v: 5}]
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    icon: 'https://placehold.co/32x32/gray/white.png',
    price: 3543.89,
    change: -1.2,
    volume: 22.8,
    marketCap: 425,
    chartData: [{v: 6}, {v: 4}, {v: 8}, {v: 5}, {v: 7}, {v: 6}, {v: 9}]
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    icon: 'https://placehold.co/32x32/purple/white.png',
    price: 150.12,
    change: 5.8,
    volume: 5.6,
    marketCap: 69,
    chartData: [{v: 2}, {v: 3}, {v: 1}, {v: 4}, {v: 2}, {v: 6}, {v: 5}]
  },
  {
    name: 'Cardano',
    symbol: 'ADA',
    icon: 'https://placehold.co/32x32/blue/white.png',
    price: 0.45,
    change: 0.8,
    volume: 0.5,
    marketCap: 16,
    chartData: [{v: 4}, {v: 5}, {v: 3}, {v: 6}, {v: 5}, {v: 7}, {v: 6}]
  },
  {
    name: 'Avalanche',
    symbol: 'AVAX',
    icon: 'https://placehold.co/32x32/red/white.png',
    price: 35.78,
    change: -3.1,
    volume: 0.8,
    marketCap: 14,
    chartData: [{v: 8}, {v: 7}, {v: 9}, {v: 6}, {v: 7}, {v: 5}, {v: 6}]
  },
  {
    name: 'Chainlink',
    symbol: 'LINK',
    icon: 'https://placehold.co/32x32/cyan/white.png',
    price: 18.50,
    change: 4.2,
    volume: 0.7,
    marketCap: 11,
    chartData: [{v: 3}, {v: 4}, {v: 2}, {v: 5}, {v: 3}, {v: 6}, {v: 5}]
  },
];

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
};

export default function MarketsPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6 pb-24 md:pb-8">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
                <BarChart2 className="w-6 h-6 text-primary" />
                Market Overview
              </CardTitle>
              <CardDescription>Explore the latest prices, volumes, and market caps.</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search assets..." className="pl-10 bg-background" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="watchlist"><Star className="w-4 h-4 mr-2" />Watchlist</TabsTrigger>
              <TabsTrigger value="defi">DeFi</TabsTrigger>
              <TabsTrigger value="nfts">NFTs</TabsTrigger>
              <TabsTrigger value="metaverse">Metaverse</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">24h Change</TableHead>
                      <TableHead className="text-right hidden md:table-cell">24h Volume</TableHead>
                      <TableHead className="text-right hidden md:table-cell">Market Cap</TableHead>
                      <TableHead className="text-center hidden md:table-cell">Last 7 Days</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {marketData.map((asset) => (
                      <TableRow key={asset.symbol} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img src={asset.icon} alt={asset.name} className="w-8 h-8 rounded-full" data-ai-hint={`${asset.name} logo`} />
                            <div>
                              <div className="font-bold text-base">{asset.name}</div>
                              <div className="text-muted-foreground text-sm">{asset.symbol}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-base">{formatCurrency(asset.price)}</TableCell>
                        <TableCell className={`text-right font-semibold ${asset.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)}%
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground hidden md:table-cell">${asset.volume}B</TableCell>
                        <TableCell className="text-right text-muted-foreground hidden md:table-cell">${asset.marketCap}B</TableCell>
                        <TableCell className="w-32 h-12 hidden md:table-cell">
                          <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={asset.chartData}>
                                  <Line 
                                      type="monotone" 
                                      dataKey="v" 
                                      stroke={asset.change >= 0 ? "hsl(var(--primary))" : "#ef4444"}
                                      strokeWidth={2} 
                                      dot={false}
                                  />
                              </LineChart>
                          </ResponsiveContainer>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                              Trade
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            <TabsContent value="watchlist">
                <div className="text-center py-16 text-muted-foreground">
                    <Star className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">Your watchlist is empty.</h3>
                    <p>Add assets to your watchlist to track them here.</p>
                </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

