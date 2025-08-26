
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { ref as dbRef, push, set } from 'firebase/database';
import { Loader2, PlusCircle, DollarSign, Type, Activity, Bitcoin, Landmark, Percent, AreaChart } from 'lucide-react';

export default function AddMarketPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    
    const [marketName, setMarketName] = useState('');
    const [marketCapital, setMarketCapital] = useState('');
    const [marketType, setMarketType] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [price, setPrice] = useState('');
    const [change, setChange] = useState('');
    const [volume, setVolume] = useState('');

    const marketTypeIcons = {
        Essensial: <Landmark className="w-4 h-4 mr-2" />,
        'Digital Crex': <Bitcoin className="w-4 h-4 mr-2" />,
        'Digital Stock': <Activity className="w-4 h-4 mr-2" />,
    };
    
    const resetForm = () => {
        setMarketName('');
        setMarketCapital('');
        setMarketType('');
        setCurrency('USD');
        setPrice('');
        setChange('');
        setVolume('');
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!marketName || !marketCapital || !marketType || !currency || !price || !change || !volume) {
            toast({
                title: "Incomplete Form",
                description: "Please fill out all fields.",
                variant: "destructive",
            });
            return;
        }

        setLoading(true);

        try {
            const marketsRef = dbRef(db, 'markets');
            const newMarketRef = push(marketsRef);
            
            await set(newMarketRef, {
                name: marketName,
                type: marketType,
                currency: currency,
                capital: Number(marketCapital),
                price: Number(price),
                change: Number(change),
                volume: Number(volume),
                createdAt: new Date().toISOString(),
            });

            toast({
                title: "Success!",
                description: "New market has been added successfully.",
            });
            
            resetForm();

        } catch (error) {
            console.error("Error adding market: ", error);
            toast({
                title: "Error",
                description: "Something went wrong while adding the market. Please try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex-1 p-6 md:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-primary flex items-center gap-2">
                        <PlusCircle /> Create New Market
                    </CardTitle>
                    <CardDescription>Fill in the details below to add a new market to the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Market Info */}
                            <div className="space-y-2">
                                <Label htmlFor="market-name">Market Name</Label>
                                <div className="relative">
                                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="market-name" placeholder="e.g., Bitcoin, EUR/USD" value={marketName} onChange={(e) => setMarketName(e.target.value)} className="pl-10"/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="market-type">Market Type</Label>
                                <Select onValueChange={setMarketType} value={marketType}>
                                    <SelectTrigger id="market-type"><SelectValue placeholder="Select market type" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Essensial"><div className="flex items-center">{marketTypeIcons.Essensial} Essensial</div></SelectItem>
                                        <SelectItem value="Digital Crex"><div className="flex items-center">{marketTypeIcons['Digital Crex']} Digital Crex</div></SelectItem>
                                        <SelectItem value="Digital Stock"><div className="flex items-center">{marketTypeIcons['Digital Stock']} Digital Stock</div></SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="currency">Currency</Label>
                                <Select onValueChange={setCurrency} value={currency}>
                                    <SelectTrigger id="currency"><SelectValue placeholder="Select currency" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="USD"><div className="flex items-center"><DollarSign className="w-4 h-4 mr-2" /> USD</div></SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {/* Financial Info */}
                             <div className="space-y-2">
                                <Label htmlFor="price">Current Price</Label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="price" placeholder="e.g., 68000.00" type="number" step="any" value={price} onChange={(e) => setPrice(e.target.value)} className="pl-10"/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="market-capital">Market Capital</Label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="market-capital" placeholder="e.g., 1000000" type="number" value={marketCapital} onChange={(e) => setMarketCapital(e.target.value)} className="pl-10"/>
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="volume">24h Volume</Label>
                                <div className="relative">
                                    <AreaChart className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="volume" placeholder="e.g., 500000" type="number" value={volume} onChange={(e) => setVolume(e.target.value)} className="pl-10"/>
                                </div>
                            </div>
                            <div className="space-y-2 md:col-span-2 lg:col-span-1">
                                <Label htmlFor="change">24h Change (%)</Label>
                                <div className="relative">
                                    <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="change" placeholder="e.g., 2.5 or -1.2" type="number" step="any" value={change} onChange={(e) => setChange(e.target.value)} className="pl-10"/>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Market...</>
                                ) : (
                                    <><PlusCircle className="mr-2 h-4 w-4" /> Add Market</>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
