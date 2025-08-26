
"use client";

import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Store, MoreVertical, Bitcoin, Landmark, Activity, Trash2, Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface MarketData {
    id: string;
    name: string;
    capital: number;
    type: 'Crypto' | 'Forex' | 'Stock';
    currency: string;
    createdAt: string;
    icon: string;
}

export default function AllMarketsPage() {
    const [markets, setMarkets] = useState<MarketData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const marketsRef = ref(db, 'markets');
        const unsubscribe = onValue(marketsRef, (snapshot) => {
            if (snapshot.exists()) {
                const marketsData: MarketData[] = Object.entries(snapshot.val()).map(([id, data]) => ({
                    id,
                    ...(data as Omit<MarketData, 'id'>)
                }));
                setMarkets(marketsData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
            } else {
                setMarkets([]);
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching markets: ", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const formatCurrency = (value: number, currency: string) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
        }).format(value || 0);
    }
    
    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    }

    const getIcon = (type: MarketData['type']) => {
        switch(type) {
            case 'Crypto': return <Bitcoin className="w-5 h-5 text-orange-400" />;
            case 'Forex': return <Landmark className="w-5 h-5 text-blue-500" />;
            case 'Stock': return <Activity className="w-5 h-5 text-green-500" />;
            default: return <Store className="w-5 h-5 text-muted-foreground" />;
        }
    }


    return (
        <main className="flex-1 p-6 md:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-primary flex items-center gap-2">
                        <Store /> All Markets
                    </CardTitle>
                    <CardDescription>A real-time list of all available markets on the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : markets.length === 0 ? (
                        <div className="text-center text-muted-foreground py-16">
                            <p>No markets to display.</p>
                            <p className="text-sm mt-2">Use the "Add Market" page to create a new market.</p>
                        </div>
                    ) : (
                        <div className="border rounded-lg overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Market Name</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Capital</TableHead>
                                        <TableHead>Date Added</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {markets.map((market) => (
                                        <TableRow key={market.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    {getIcon(market.type)}
                                                    <span>{market.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary">{market.type}</Badge>
                                            </TableCell>
                                            <TableCell className="font-semibold">{formatCurrency(market.capital, market.currency)}</TableCell>
                                            <TableCell>{formatDate(market.createdAt)}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreVertical className="h-4 w-4" />
                                                            <span className="sr-only">Open menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                                                            <Edit className="w-4 h-4" /> Edit
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500 flex items-center gap-2">
                                                            <Trash2 className="w-4 h-4" /> Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </main>
    );
}
