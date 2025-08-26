
"use client";

import { useEffect, useState } from 'react';
import { ref, onValue, update } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Store, MoreVertical, Edit, Trash2, ArrowUp, ArrowDown, DollarSign, Percent, AreaChart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';


interface MarketData {
    id: string;
    name: string;
    type: 'Digital Crex' | 'Essensial' | 'Digital Stock';
    currency: string;
    capital: number;
    price: number;
    change: number;
    volume: number;
    createdAt: string;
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
}

export default function AllMarketsPage() {
    const [markets, setMarkets] = useState<MarketData[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMarket, setSelectedMarket] = useState<MarketData | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editData, setEditData] = useState({ price: '', capital: '', change: '', volume: '' });
    const [isUpdating, setIsUpdating] = useState(false);
    const { toast } = useToast();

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

    const handleOpenDialog = (market: MarketData) => {
        setSelectedMarket(market);
        setEditData({
            price: market.price?.toString() || '',
            capital: market.capital?.toString() || '',
            change: market.change?.toString() || '',
            volume: market.volume?.toString() || '',
        });
        setIsDialogOpen(true);
    };

    const handleUpdateMarket = async () => {
        if (!selectedMarket || !editData.price || !editData.capital || !editData.change || !editData.volume) {
            toast({ title: "Error", description: "All fields are required.", variant: "destructive" });
            return;
        }

        setIsUpdating(true);
        const marketRef = ref(db, `markets/${selectedMarket.id}`);
        try {
            await update(marketRef, {
                price: Number(editData.price),
                capital: Number(editData.capital),
                change: Number(editData.change),
                volume: Number(editData.volume),
            });
            toast({ title: "Success", description: `${selectedMarket.name} has been updated.` });
            setIsDialogOpen(false);
        } catch (error) {
            console.error("Error updating market: ", error);
            toast({ title: "Error", description: "Failed to update market.", variant: "destructive" });
        } finally {
            setIsUpdating(false);
        }
    };
    
    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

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
                        <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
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
                                        <TableHead>Market</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Price</TableHead>
                                        <TableHead>24h Change</TableHead>
                                        <TableHead>24h Volume</TableHead>
                                        <TableHead>Market Cap</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {markets.map((market) => (
                                        <TableRow key={market.id}>
                                            <TableCell className="font-medium">{market.name}</TableCell>
                                            <TableCell><Badge variant="secondary">{market.type}</Badge></TableCell>
                                            <TableCell>{formatCurrency(market.price, market.currency, market.price < 1 ? 4 : 2)}</TableCell>
                                            <TableCell className={market.change >= 0 ? 'text-green-500' : 'text-red-500'}>
                                                <div className="flex items-center gap-1 font-medium">
                                                    {market.change >= 0 ? <ArrowUp className="w-3 h-3"/> : <ArrowDown className="w-3 h-3"/>}
                                                    {market.change?.toFixed(2)}%
                                                </div>
                                            </TableCell>
                                            <TableCell>{formatCompact(market.volume, market.currency)}</TableCell>
                                            <TableCell>{formatCompact(market.capital, market.currency)}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /><span className="sr-only">Open menu</span></Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem className="cursor-pointer flex items-center gap-2" onClick={() => handleOpenDialog(market)}><Edit className="w-4 h-4" /> Edit</DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500 flex items-center gap-2"><Trash2 className="w-4 h-4" /> Delete</DropdownMenuItem>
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

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Edit Market: {selectedMarket?.name}</DialogTitle>
                        <DialogDescription>Update the financial details for this market.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4 grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price">Price</Label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="price" type="number" value={editData.price} onChange={(e) => setEditData({...editData, price: e.target.value})} className="pl-8"/>
                            </div>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="change">24h Change (%)</Label>
                             <div className="relative">
                                <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="change" type="number" value={editData.change} onChange={(e) => setEditData({...editData, change: e.target.value})} className="pl-8"/>
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="volume">24h Volume</Label>
                             <div className="relative">
                                <AreaChart className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="volume" type="number" value={editData.volume} onChange={(e) => setEditData({...editData, volume: e.target.value})} className="pl-8"/>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="capital">Market Capital</Label>
                             <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="capital" type="number" value={editData.capital} onChange={(e) => setEditData({...editData, capital: e.target.value})} className="pl-8"/>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                        <Button type="button" onClick={handleUpdateMarket} disabled={isUpdating}>
                            {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    );
}
