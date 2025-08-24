
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Search, ChevronDown, List, LayoutGrid, Star, TrendingUp } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


const marketData = [
  {
    name: 'EURUSD',
    description: 'Euro vs US Dollar',
    icons: ['https://placehold.co/32x32/003399/FFFFFF.png', 'https://placehold.co/32x32/b22234/FFFFFF.png'],
    price: 1.05345,
    change: -0.05,
    chartData: [{v: 8}, {v: 7}, {v: 9}, {v: 6}, {v: 7}, {v: 5}, {v: 6}]
  },
  {
    name: 'USTEC',
    description: 'US Tech 100 Index',
    icons: ['https://placehold.co/32x32/b22234/FFFFFF.png', 'https://placehold.co/32x32/000000/FFFFFF.png'],
    price: 11399.34,
    change: -0.07,
    chartData: [{v: 6}, {v: 9}, {v: 8}, {v: 5}, {v: 7}, {v: 6}, {v: 5}]
  },
  {
    name: 'GBPUSD',
    description: 'Great Britain Pound vs US Dollar',
    icons: ['https://placehold.co/32x32/012169/FFFFFF.png', 'https://placehold.co/32x32/b22234/FFFFFF.png'],
    price: 1.21643,
    change: 0.22,
    chartData: [{v: 2}, {v: 3}, {v: 1}, {v: 4}, {v: 2}, {v: 6}, {v: 5}]
  },
  {
    name: 'USDJPY',
    description: 'US Dollar vs Japanese Yen',
    icons: ['https://placehold.co/32x32/b22234/FFFFFF.png', 'https://placehold.co/32x32/bc002d/FFFFFF.png'],
    price: 131.589,
    change: -0.23,
    chartData: [{v: 8}, {v: 7}, {v: 9}, {v: 6}, {v: 7}, {v: 5}, {v: 4}]
  },
  {
    name: 'XAUUSD',
    description: 'Gold vs US Dollar',
    icons: ['https://placehold.co/32x32/FFD700/000000.png', 'https://placehold.co/32x32/b22234/FFFFFF.png'],
    price: 1833.079,
    change: 0.33,
    chartData: [{v: 3}, {v: 4}, {v: 2}, {v: 5}, {v: 3}, {v: 6}, {v: 5}]
  },
];

const formatCurrency = (value: number, decimals: number = 5) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
};


export default function MarketsPage() {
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
           <div className="col-span-2 flex justify-end">
              <div className="p-1 bg-muted rounded-md flex items-center">
                  <Button variant="ghost" size="sm" className="bg-background shadow-sm h-8 w-10">
                      <LayoutGrid className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-10">
                      <List className="w-5 h-5" />
                  </Button>
              </div>
          </div>
        </div>

        <Tabs defaultValue="popular" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto no-scrollbar bg-transparent p-0 border-b rounded-none mb-4">
            <TabsTrigger value="favorites" className="shrink-0">Favorites (3)</TabsTrigger>
            <TabsTrigger value="popular" className="shrink-0">Popular</TabsTrigger>
            <TabsTrigger value="top-movers" className="shrink-0">Top Movers</TabsTrigger>
            <TabsTrigger value="majors" className="shrink-0">Majors</TabsTrigger>
            <TabsTrigger value="metals" className="shrink-0">Metals</TabsTrigger>
          </TabsList>
          
          <TabsContent value="popular">
            <div className="space-y-4">
              {marketData.map((asset) => (
                <Card key={asset.name} className="bg-card shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="flex-shrink-0 flex -space-x-2">
                       <img src={asset.icons[0]} alt="" className="w-8 h-8 rounded-full border-2 border-background" data-ai-hint="currency flag" />
                       <img src={asset.icons[1]} alt="" className="w-8 h-8 rounded-full border-2 border-background" data-ai-hint="currency flag" />
                    </div>
                    <div className="flex-1 grid grid-cols-3 items-center gap-2">
                      <div className="col-span-1">
                        <p className="font-bold text-base">{asset.name}</p>
                        <p className="text-muted-foreground text-sm truncate">{asset.description}</p>
                      </div>
                      <div className="col-span-1 text-right">
                        <p className="font-semibold text-base">{formatCurrency(asset.price)}</p>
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
