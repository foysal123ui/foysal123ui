
"use client";

import { useEffect, useState } from 'react';
import { ref, onValue, update, push } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Users, MoreVertical, Plus, Minus, DollarSign, Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';


interface UserData {
    id: string;
    username: string;
    email: string;
    userId: string;
    balance: number;
    createdAt: string;
}

export default function AllUsersPage() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [amount, setAmount] = useState<number | string>('');
    const [isUpdating, setIsUpdating] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const usersRef = ref(db, 'users');
        const unsubscribe = onValue(usersRef, (snapshot) => {
            if (snapshot.exists()) {
                const usersData: UserData[] = Object.entries(snapshot.val()).map(([id, data]) => ({
                    id,
                    ...(data as Omit<UserData, 'id'>)
                }));
                setUsers(usersData);
            } else {
                setUsers([]);
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching users: ", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const formatBalance = (balance: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(balance || 0);
    }

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString();
    }
    
    const handleOpenDialog = (user: UserData) => {
        setSelectedUser(user);
        setIsDialogOpen(true);
    }

    const handleBalanceUpdate = async (operation: 'add' | 'deduct') => {
        if (!selectedUser || !amount || Number(amount) <= 0) {
            toast({
                title: "Invalid Amount",
                description: "Please enter a positive number.",
                variant: "destructive",
            });
            return;
        }

        setIsUpdating(true);
        const numericAmount = Number(amount);
        const currentBalance = selectedUser.balance || 0;
        let newBalance: number;

        if (operation === 'add') {
            newBalance = currentBalance + numericAmount;
        } else {
            if (currentBalance < numericAmount) {
                toast({
                    title: "Insufficient Balance",
                    description: "Cannot deduct more than the user's current balance.",
                    variant: "destructive",
                });
                setIsUpdating(false);
                return;
            }
            newBalance = currentBalance - numericAmount;
        }

        try {
            // Create transaction log
            const transactionRef = ref(db, `transactions/${selectedUser.id}`);
            const newTransactionRef = push(transactionRef);
            await update(newTransactionRef, {
                amount: numericAmount,
                type: operation === 'add' ? 'Credit' : 'Debit',
                status: operation === 'add' ? 'Credit by Admin' : 'Debit by Admin',
                description: `Balance ${operation === 'add' ? 'added' : 'deducted'} by AI Admin System.`,
                timestamp: new Date().toISOString(),
            });

            // Update user balance
            const userRef = ref(db, `users/${selectedUser.id}`);
            await update(userRef, { balance: newBalance });
            toast({
                title: "Success",
                description: `${selectedUser.username}'s balance updated to ${formatBalance(newBalance)}.`,
            });
            
            // Close dialog and reset state
            setIsDialogOpen(false);
            setSelectedUser(null);
            setAmount('');
        } catch (error) {
            console.error("Balance update error:", error);
            toast({
                title: "Error",
                description: "Failed to update user balance.",
                variant: "destructive",
            });
        } finally {
            setIsUpdating(false);
        }
    };


    return (
        <main className="flex-1 p-6 md:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-primary flex items-center gap-2">
                        <Users /> User Management
                    </CardTitle>
                    <CardDescription>A real-time list of all registered users and their balances.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : users.length === 0 ? (
                        <div className="text-center text-muted-foreground py-16">
                            <p>No users to display.</p>
                            <p className="text-sm mt-2">When new users register, they will appear here.</p>
                        </div>
                    ) : (
                        <div className="border rounded-lg overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Username</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>User ID</TableHead>
                                        <TableHead>Balance</TableHead>
                                        <TableHead>Joined Date</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">{user.username}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="font-mono">
                                                    {user.userId}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="font-semibold text-right pr-4">{formatBalance(user.balance)}</TableCell>
                                            <TableCell>{formatDate(user.createdAt)}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreVertical className="h-4 w-4" />
                                                            <span className="sr-only">Open menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem className="cursor-pointer">View Details</DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleOpenDialog(user)}>
                                                            <DollarSign className="w-4 h-4 mr-2" />
                                                            Manage Balance
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500">Delete User</DropdownMenuItem>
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
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Manage Balance for {selectedUser?.username}</DialogTitle>
                        <DialogDescription>
                            Current Balance: {formatBalance(selectedUser?.balance || 0)}. Add or deduct funds from the user's account.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="amount" className="text-right">
                                Amount
                            </Label>
                            <Input
                                id="amount"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="col-span-3"
                                placeholder="e.g., 100.00"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button 
                          variant="outline" 
                          className="w-full sm:w-auto" 
                          onClick={() => handleBalanceUpdate('deduct')}
                          disabled={isUpdating}
                        >
                            {isUpdating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Minus className="mr-2 h-4 w-4" />}
                            Deduct Balance
                        </Button>
                        <Button 
                          className="w-full sm:w-auto" 
                          onClick={() => handleBalanceUpdate('add')}
                          disabled={isUpdating}
                        >
                            {isUpdating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                            Add Balance
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    );
}
