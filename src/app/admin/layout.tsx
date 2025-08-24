
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      const isAdminSession = localStorage.getItem('admin_auth_flag') === 'true';

      if (user && isAdminSession) {
        // User is logged in with Firebase and has the admin flag
        setIsVerified(true);
      } else {
        // Not an admin or not logged in, redirect to admin login
        router.replace('/ai-admin-system');
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [router]);

  if (!isVerified) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-black">
        <Loader2 className="h-12 w-12 animate-spin text-cyan-500" />
      </div>
    );
  }

  return <div className="bg-black text-white min-h-dvh">{children}</div>;
}
