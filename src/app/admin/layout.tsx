
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { ref, get } from 'firebase/database';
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
        // User is authenticated, now check if they are an admin in Realtime Database.
        try {
          const adminRef = ref(db, `admins/${user.uid}`);
          const adminSnapshot = await get(adminRef);
          
          if (adminSnapshot.exists() && adminSnapshot.val().role === 'admin') {
            setIsVerified(true);
            localStorage.setItem('admin_auth_token', user.uid);
          } else {
            // User is not an admin, log them out.
            await auth.signOut();
            localStorage.removeItem('admin_auth_token');
            router.replace('/ai-admin-system');
          }
        } catch (error) {
           // Error fetching admin doc. Log out.
           console.error("Admin verification error:", error);
           await auth.signOut();
           localStorage.removeItem('admin_auth_token');
           router.replace('/ai-admin-system');
        }
      } else {
        // Not logged in, redirect to admin login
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
    return null;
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
