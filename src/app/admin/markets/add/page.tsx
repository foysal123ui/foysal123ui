
"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Loader2, Upload, PlusCircle, DollarSign, Type, FileText } from 'lucide-react';
import Image from 'next/image';

export default function AddMarketPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [marketName, setMarketName] = useState('');
    const [marketDescription, setMarketDescription] = useState('');
    const [marketCapital, setMarketCapital] = useState('');
    const [marketType, setMarketType] = useState('');
    const [marketLogo, setMarketLogo] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setMarketLogo(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!marketName || !marketDescription || !marketCapital || !marketType || !marketLogo) {
            toast({
                title: "Incomplete Form",
                description: "Please fill out all fields and upload a logo.",
                variant: "destructive",
            });
            return;
        }

        setLoading(true);

        try {
            // 1. Upload logo to Firebase Storage
            const logoRef = ref(storage, `market_logos/${Date.now()}_${marketLogo.name}`);
            const snapshot = await uploadBytes(logoRef, marketLogo);
            const logoUrl = await getDownloadURL(snapshot.ref);

            // 2. Add market data to Firestore
            await addDoc(collection(db, 'markets'), {
                name: marketName,
                description: marketDescription,
                capital: parseFloat(marketCapital),
                type: marketType,
                logoUrl: logoUrl,
                createdAt: serverTimestamp(),
            });

            toast({
                title: "Success!",
                description: "New market has been added successfully.",
            });
            
            router.push('/admin/dashboard'); // Redirect after success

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
                                        type="number"
                                        placeholder="e.g., 1000000"
                                        value={marketCapital}
                                        onChange={(e) => setMarketCapital(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="market-description">Description</Label>
                                 <div className="relative">
                                    <FileText className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                    <Textarea 
                                        id="market-description"
                                        placeholder="A brief description of the market..."
                                        value={marketDescription}
                                        onChange={(e) => setMarketDescription(e.target.value)}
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
                                        <SelectItem value="Forex">Forex</SelectItem>
                                        <SelectItem value="Crypto">Crypto</SelectItem>
                                        <SelectItem value="Stock">Stock</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Market Logo</Label>
                                <div 
                                    className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
                                    onClick={handleUploadClick}
                                >
                                    <input 
                                        type="file" 
                                        ref={fileInputRef} 
                                        onChange={handleFileChange} 
                                        className="hidden" 
                                        accept="image/png, image/jpeg, image/gif, image/svg+xml"
                                    />
                                    {previewUrl ? (
                                        <div className="relative w-24 h-24 mx-auto">
                                            <Image src={previewUrl} alt="Logo preview" layout="fill" objectFit="contain" className="rounded-full" />
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                            <Upload className="w-8 h-8" />
                                            <span>Click to upload logo</span>
                                            <p className="text-xs">PNG, JPG, SVG up to 2MB</p>
                                        </div>
                                    )}
                                </div>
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

    