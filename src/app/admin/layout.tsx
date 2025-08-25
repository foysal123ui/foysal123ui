
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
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
    const sessionToken = localStorage.getItem('admin_auth_token');
    
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user && sessionToken === user.uid) {
        // User is authenticated, now check if they are an admin in Firestore.
        try {
          const adminDocRef = doc(db, "admins", user.uid);
          const adminDoc = await getDoc(adminDocRef);
          if (adminDoc.exists() && adminDoc.data().role === 'admin') {
            setIsVerified(true);
          } else {
            // User is not an admin, log them out.
            localStorage.removeItem('admin_auth_token');
            router.replace('/ai-admin-system');
          }
        } catch (error) {
           // Error fetching admin doc, likely due to rules. Log out.
           console.error("Admin verification error:", error);
           localStorage.removeItem('admin_auth_token');
           router.replace('/ai-admin-system');
        }
      } else {
        // Not logged in or token mismatch, redirect to admin login
        localStorage.removeItem('admin_auth_token');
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
        <p className="text-muted-foreground">Access Denied. Redirecting...</p>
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
