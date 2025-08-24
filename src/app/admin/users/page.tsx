
"use client";

import { useEffect, useState } from 'react';
import { collection, getDocs, onSnapshot } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { onAuthStateChanged, User } from 'firebase/auth';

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
    const [adminUser, setAdminUser] = useState<User | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setAdminUser(user);
            } else {
                setAdminUser(null);
            }
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!adminUser) {
            // Do not fetch if admin is not logged in
            setLoading(false);
            return;
        };

        setLoading(true);
        try {
            const usersCollection = collection(db, 'users');
            const unsubscribe = onSnapshot(usersCollection, (querySnapshot) => {
                const usersList = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as UserData));
                setUsers(usersList);
                setLoading(false);
            }, (error) => {
                console.error("Error fetching users: ", error);
                setLoading(false);
            });

            return () => unsubscribe();
        } catch (error) {
            console.error("Error setting up snapshot: ", error);
            setLoading(false);
        }
    }, [adminUser]);

    return (
        <main className="flex-1 p-6 md:p-8">
            <Card className="bg-slate-900/70 border-slate-800 text-slate-200">
                <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <Users /> All Registered Users
                    </CardTitle>
                    <CardDescription>A list of all users in the database.</CardDescription>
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
                                        <TableRow key={user.id} className="hover:bg-slate-800/50 border-b-slate-800">
                                            <TableCell className="font-medium">{user.username}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                                                    {user.userId}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.createdAt?.toDate().toLocaleDateString()}</TableCell>
                                            <TableCell className="text-right">
                                                <button className="text-cyan-400 hover:underline">View</button>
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

