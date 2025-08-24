"use client";

import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, LogOut } from 'lucide-react';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
      } else {
        router.push('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-900">
        <Loader2 className="h-12 w-12 animate-spin text-pink-500" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-pink-900 p-4">
      <Card className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border-pink-500/20 shadow-2xl rounded-3xl text-foreground">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
            Dashboard
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground">
            Welcome back, {userData?.username || user?.email}!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg border border-pink-500/20 bg-slate-800/60">
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Username:</strong> {userData?.username}</p>
            <p><strong>User ID:</strong> {userData?.userId}</p>
            <p><strong>Joined:</strong> {userData?.createdAt?.toDate().toLocaleDateString()}</p>
          </div>
          <Button onClick={handleLogout} className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
