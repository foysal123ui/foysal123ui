
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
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
          } else {
            // User is not an admin, log them out.
            await signOut(auth);
            router.replace('/ai-admin-system');
          }
        } catch (error) {
           // Error fetching admin doc. Log out.
           console.error("Admin verification error:", error);
           await signOut(auth);
           router.replace('/ai-admin-system');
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
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
      >
        <div className="flex min-h-dvh w-full items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </ThemeProvider>
    );
  }

  if (!isVerified) {
    // This state will be briefly visible before the redirect happens if not verified.
    // Or if the check completes and the user is not an admin.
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
