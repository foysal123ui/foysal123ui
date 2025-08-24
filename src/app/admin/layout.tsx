
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const isAdminAuthenticated = localStorage.getItem('admin_auth_token') === 'true';
    if (!isAdminAuthenticated) {
      router.replace('/ai-admin-system');
    } else {
      setIsVerified(true);
    }
  }, [router]);

  if (!isVerified) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-slate-900">
        <Loader2 className="h-12 w-12 animate-spin text-cyan-500" />
      </div>
    );
  }

  return <div className="bg-slate-900 text-white min-h-dvh">{children}</div>;
}
