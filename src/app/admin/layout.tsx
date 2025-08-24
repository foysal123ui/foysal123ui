
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ThemeProvider } from '@/components/theme-provider';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        // User is logged in with Firebase, now check if they are an admin
        const adminDocRef = doc(db, 'admins', user.uid);
        try {
          const adminDoc = await getDoc(adminDocRef);
          if (adminDoc.exists() && adminDoc.data().role === 'admin') {
            // User is an admin
            setIsVerified(true);
          } else if (!adminDoc.exists()) {
            // If the doc doesn't exist, this might be the first login. Create it.
            // This is a failsafe for the logic in the login page.
            await setDoc(adminDocRef, { email: user.email, role: 'admin' }, { merge: true });
            setIsVerified(true);
          }
          else {
            // Not an admin, redirect to home or login page
            router.replace('/');
          }
        } catch (error) {
          console.error("Error checking admin status:", error);
          router.replace('/');
        }
      } else {
        // Not logged in, redirect to admin login
        router.replace('/ai-admin-system');
      }
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!isVerified) {
    // This part will be shown briefly if not verified before redirect
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <div className="bg-background text-foreground min-h-dvh">{children}</div>
    </ThemeProvider>
  );
}
