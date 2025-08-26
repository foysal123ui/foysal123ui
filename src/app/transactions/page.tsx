
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowUp, ArrowDown, History, ArrowLeft, Bot } from 'lucide-react';
import { ref, onValue, query, orderByChild, equalTo } from 'firebase/database';
import { db, auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';

interface TransactionData {
    id: string;
    amount: number;
    description: string;
    status: string;
    timestamp: string;
    type: 'Credit' | 'Debit';
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
};

const formatDate = (isoString: string) => {
    if (!isoString) return 'N/A';
    const date = parseISO(isoString);
    return format(date, "MMM dd, yyyy 'at' hh:mm a");
};


export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<TransactionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
            setUser(currentUser);
            const transactionsRef = ref(db, `transactions/${currentUser.uid}`);
            const q = query(transactionsRef, orderByChild('timestamp'));
            
            const unsubscribeDb = onValue(q, (snapshot) => {
                if (snapshot.exists()) {
                    const data: TransactionData[] = [];
                    snapshot.forEach(childSnapshot => {
                        data.push({ id: childSnapshot.key, ...childSnapshot.val() });
                    });
                    setTransactions(data.reverse()); // Show newest first
                } else {
                    setTransactions([]);
                }
                setLoading(false);
            }, (error) => {
                console.error("Error fetching transactions:", error);
                setLoading(false);
            });

            return () => unsubscribeDb();

        } else {
            router.push('/login');
        }
    });

    return () => unsubscribeAuth();
  }, [router]);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto py-6 px-4 md:px-6 pb-24 md:pb-8">
        <div className="flex items-center gap-4 mb-8">
             <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => router.back()}>
                <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <History className="w-6 h-6 text-primary" />
            </div>
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">Transaction History</h1>
                <p className="text-muted-foreground">A record of all your account activities.</p>
            </div>
        </div>
        
        <Card className="shadow-sm">
            <CardContent className="p-0">
                 {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : transactions.length === 0 ? (
                    <div className="text-center py-24 text-muted-foreground">
                        <History className="w-16 h-16 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold">No transactions found.</h3>
                        <p>Your account history will appear here once you start trading.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map((tx) => (
                                    <TableRow key={tx.id}>
                                        <TableCell className="text-muted-foreground whitespace-nowrap">{formatDate(tx.timestamp)}</TableCell>
                                        <TableCell>
                                            <Badge variant={tx.type === 'Credit' ? 'default' : 'destructive'} className={tx.type === 'Credit' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}>
                                                <div className="flex items-center gap-1">
                                                    {tx.type === 'Credit' ? <ArrowDown className="w-3 h-3"/> : <ArrowUp className="w-3 h-3"/>}
                                                    {tx.status}
                                                </div>
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                           <div className="flex items-center gap-2">
                                            <Bot className="w-4 h-4 text-primary" />
                                            <span>{tx.description}</span>
                                           </div>
                                        </TableCell>
                                        <TableCell className={`text-right font-semibold ${tx.type === 'Credit' ? 'text-green-500' : 'text-red-500'}`}>
                                            {tx.type === 'Credit' ? '+' : '-'} {formatCurrency(tx.amount)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
