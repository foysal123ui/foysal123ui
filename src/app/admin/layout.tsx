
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
    // First, check for the session token in localStorage for a quicker verification
    const sessionToken = localStorage.getItem('admin_auth_token');
    
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user && sessionToken === user.uid) {
        // User is logged in and session token matches. Assume admin and verify.
        const adminDocRef = doc(db, 'admins', user.uid);
        try {
          const adminDoc = await getDoc(adminDocRef);
          if (adminDoc.exists() && adminDoc.data().role === 'admin') {
            setIsVerified(true);
          } else {
            // If doc doesn't exist or role is wrong, clear token and redirect
            localStorage.removeItem('admin_auth_token');
            router.replace('/ai-admin-system');
          }
        } catch (error) {
          console.error("Error checking admin status:", error);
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
        <p className="text-muted-foreground">Redirecting to login...</p>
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
