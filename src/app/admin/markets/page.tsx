
"use client";

import { useEffect, useState } from 'react';
import { ref, onValue, update, remove, push, serverTimestamp, get, query, limitToLast, set } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Store, MoreVertical, Edit, Trash2, ArrowUp, ArrowDown, DollarSign, Percent, AreaChart, AlertTriangle, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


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
    priceHistory: Record<string, CandleData>;
}

interface CandleData {
    open: number;
    high: number;
    low: number;
    close: number;
    timestamp: any;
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
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isAiPriceDialogOpen, setIsAiPriceDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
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
    
    const handleOpenAiPriceDialog = (market: MarketData) => {
        setSelectedMarket(market);
        setEditData({ ...editData, price: market.price?.toString() || '' });
        setIsAiPriceDialogOpen(true);
    };

    const handleOpenEditDialog = (market: MarketData) => {
        setSelectedMarket(market);
        setEditData({
            price: market.price?.toString() || '',
            capital: market.capital?.toString() || '',
            change: market.change?.toString() || '',
            volume: market.volume?.toString() || '',
        });
        setIsEditDialogOpen(true);
    };

    const handleUpdateMarket = async (isQuickUpdate = false) => {
        if (!selectedMarket || !editData.price) {
            toast({ title: "Error", description: "Price is required.", variant: "destructive" });
            return;
        }
        
        if (!isQuickUpdate && (!editData.capital || !editData.change || !editData.volume)) {
             toast({ title: "Error", description: "All fields are required for a full update.", variant: "destructive" });
            return;
        }

        setIsUpdating(true);
        const marketRef = ref(db, `markets/${selectedMarket.id}`);
        const newPrice = Number(editData.price);

        try {
            const priceHistoryRef = ref(db, `markets/${selectedMarket.id}/priceHistory`);
            const lastCandleQuery = query(priceHistoryRef, limitToLast(1));
            const lastCandleSnapshot = await get(lastCandleQuery);
            
            let lastCandle: CandleData | null = null;
            if(lastCandleSnapshot.exists()) {
                const key = Object.keys(lastCandleSnapshot.val())[0];
                lastCandle = lastCandleSnapshot.val()[key];
            }

            const openPrice = lastCandle ? lastCandle.close : selectedMarket.price;
            
            const newCandle: CandleData = {
                open: openPrice,
                high: Math.max(openPrice, newPrice),
                low: Math.min(openPrice, newPrice),
                close: newPrice,
                timestamp: serverTimestamp(),
            };

            const newPriceHistoryRef = push(priceHistoryRef);
            await set(newPriceHistoryRef, newCandle);
            
            const updatePayload: any = { price: newPrice };
            if(!isQuickUpdate) {
                updatePayload.capital = Number(editData.capital);
                updatePayload.change = Number(editData.change);
                updatePayload.volume = Number(editData.volume);
            }

            await update(marketRef, updatePayload);

            toast({ title: "Success", description: `${selectedMarket.name} has been updated.` });
            if (isQuickUpdate) {
                setIsAiPriceDialogOpen(false);
            } else {
                setIsEditDialogOpen(false);
            }
        } catch (error) {
            console.error("Error updating market: ", error);
            toast({ title: "Error", description: "Failed to update market.", variant: "destructive" });
        } finally {
            setIsUpdating(false);
        }
    };
    
    const handleOpenDeleteDialog = (market: MarketData) => {
        setSelectedMarket(market);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteMarket = async () => {
        if (!selectedMarket) return;
        
        setIsUpdating(true);
        const marketRef = ref(db, `markets/${selectedMarket.id}`);
        try {
            await remove(marketRef);
            toast({ title: "Success", description: `Market "${selectedMarket.name}" has been deleted.` });
            setIsDeleteDialogOpen(false);
        } catch (error) {
             console.error("Error deleting market: ", error);
            toast({ title: "Error", description: "Failed to delete market.", variant: "destructive" });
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
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={() => handleOpenAiPriceDialog(market)}>
                                                        <Bot className="h-4 w-4" />
                                                        <span className="sr-only">AI Quick Update</span>
                                                    </Button>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /><span className="sr-only">Open menu</span></Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem className="cursor-pointer flex items-center gap-2" onClick={() => handleOpenEditDialog(market)}><Edit className="w-4 h-4" /> Edit</DropdownMenuItem>
                                                            <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500 flex items-center gap-2" onClick={() => handleOpenDeleteDialog(market)}><Trash2 className="w-4 h-4" /> Delete</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
            
            {/* AI Quick Price Dialog */}
            <Dialog open={isAiPriceDialogOpen} onOpenChange={setIsAiPriceDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2"><Bot className="text-primary"/>AI Quick Price Update</DialogTitle>
                        <DialogDescription>Quickly update the price for {selectedMarket?.name}. This will create a new candle in the chart.</DialogDescription>
                    </DialogHeader>
                     <div className="py-4">
                        <Label htmlFor="quick-price">New Price</Label>
                        <div className="relative mt-2">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                id="quick-price" 
                                type="number" 
                                step="any"
                                value={editData.price} 
                                onChange={(e) => setEditData({...editData, price: e.target.value})} 
                                className="pl-8"
                                placeholder={`Current: ${formatCurrency(selectedMarket?.price || 0, selectedMarket?.currency || 'USD')}`}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                        <Button type="button" onClick={() => handleUpdateMarket(true)} disabled={isUpdating}>
                            {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Update Price
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>


            {/* Edit Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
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
                        <Button type="button" onClick={() => handleUpdateMarket(false)} disabled={isUpdating}>
                            {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2"><AlertTriangle className="text-destructive"/>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the <strong>{selectedMarket?.name}</strong> market from the database.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteMarket} className="bg-destructive hover:bg-destructive/90" disabled={isUpdating}>
                            {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </main>
    );
}

    