import { Logo } from '@/components/logo';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-pink-900 p-4">
      <div className="absolute top-4 left-4 md:top-8 md:left-8">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      {children}
    </div>
  );
}
