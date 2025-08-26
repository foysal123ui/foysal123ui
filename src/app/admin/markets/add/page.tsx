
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
import { Loader2, PlusCircle, DollarSign, Type, Activity, Bitcoin, Landmark } from 'lucide-react';

export default function AddMarketPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [marketName, setMarketName] = useState('');
    const [marketCapital, setMarketCapital] = useState('');
    const [marketType, setMarketType] = useState('');
    const [currency, setCurrency] = useState('USD');

    const marketTypeIcons = {
        Forex: <Landmark className="w-4 h-4 mr-2" />,
        Crypto: <Bitcoin className="w-4 h-4 mr-2" />,
        Stock: <Activity className="w-4 h-4 mr-2" />,
    };
    
    const resetForm = () => {
        setMarketName('');
        setMarketCapital('');
        setMarketType('');
        setCurrency('USD');
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!marketName || !marketCapital || !marketType || !currency) {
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
            const newMarketRef = push(marketsRef); // Creates a unique key
            
            let iconName = 'dollar-sign';
            if (marketType === 'Crypto') iconName = 'bitcoin';
            if (marketType === 'Forex') iconName = 'landmark';
            if (marketType === 'Stock') iconName = 'activity';

            await set(newMarketRef, {
                name: marketName,
                capital: Number(marketCapital),
                type: marketType,
                currency: currency,
                icon: iconName,
                createdAt: new Date().toISOString(),
            });

            toast({
                title: "Success!",
                description: "New market has been added successfully.",
            });
            
            resetForm();
            // No need to redirect, admin might want to add more markets.
            // router.push('/admin/dashboard');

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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="market-name">Market Name</Label>
                                <div className="relative">
                                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input 
                                        id="market-name" 
                                        placeholder="e.g., Bitcoin, EUR/USD"
                                        value={marketName}
                                        onChange={(e) => setMarketName(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="market-capital">Market Capital</Label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input 
                                        id="market-capital"
                                        placeholder="e.g., 1000000"
                                        type="number"
                                        value={marketCapital}
                                        onChange={(e) => setMarketCapital(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                           
                             <div className="space-y-2">
                                <Label htmlFor="market-type">Market Type</Label>
                                <Select onValueChange={setMarketType} value={marketType}>
                                    <SelectTrigger id="market-type">
                                        <SelectValue placeholder="Select market type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Forex">
                                            <div className="flex items-center">
                                                {marketTypeIcons.Forex} Forex
                                            </div>
                                        </SelectItem>
                                        <SelectItem value="Crypto">
                                            <div className="flex items-center">
                                                {marketTypeIcons.Crypto} Crypto
                                            </div>
                                        </SelectItem>
                                        <SelectItem value="Stock">
                                            <div className="flex items-center">
                                                {marketTypeIcons.Stock} Stock
                                            </div>
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="currency">Currency</Label>
                                <Select onValueChange={setCurrency} value={currency}>
                                    <SelectTrigger id="currency">
                                        <SelectValue placeholder="Select currency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="USD">
                                            <div className="flex items-center">
                                                <DollarSign className="w-4 h-4 mr-2" /> USD
                                            </div>
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creating Market...
                                    </>
                                ) : (
                                    <>
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Add Market
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
