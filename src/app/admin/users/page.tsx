
"use client";

import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Users, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface UserData {
    id: string;
    username: string;
    email: string;
    userId: string;
    createdAt: {
        toDate: () => Date;
    };
}

export default function AllUsersPage() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const usersCollection = collection(db, 'users');
        
        // onSnapshot real-time updates listen করে
        const unsubscribe = onSnapshot(usersCollection, (querySnapshot) => {
            const usersList = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as UserData));
            setUsers(usersList);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching users with real-time updates: ", error);
            setLoading(false);
        });

        // Cleanup the listener when the component unmounts
        return () => unsubscribe();
    }, []);

    return (
        <main className="flex-1 p-6 md:p-8">
            <Card className="bg-slate-900/70 border-slate-800 text-slate-200">
                <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <Users /> User Management
                    </CardTitle>
                    <CardDescription>A real-time list of all registered users.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
                        </div>
                    ) : (
                        <div className="border border-slate-800 rounded-lg overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="hover:bg-slate-800/50 border-b-slate-800">
                                        <TableHead className="text-slate-300">Username</TableHead>
                                        <TableHead className="text-slate-300">Email</TableHead>
                                        <TableHead className="text-slate-300">User ID</TableHead>
                                        <TableHead className="text-slate-300">Joined Date</TableHead>
                                        <TableHead className="text-right text-slate-300">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id} className="hover:bg-slate-800/50 border-b-slate-800 border-b-slate-800/50">
                                            <TableCell className="font-medium">{user.username}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-500/30 font-mono">
                                                    {user.userId}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.createdAt?.toDate().toLocaleDateString()}</TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreVertical className="h-4 w-4" />
                                                            <span className="sr-only">Open menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="bg-slate-900 border-slate-700 text-slate-200">
                                                        <DropdownMenuItem className="cursor-pointer focus:bg-slate-800">View Details</DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer focus:bg-slate-800">Edit User</DropdownMenuItem>
                                                        <DropdownMenuItem className="cursor-pointer text-red-400 focus:bg-red-900/50 focus:text-red-300">Delete User</DropdownMenuItem>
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
