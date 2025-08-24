
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/logo';
import { Bell, Home, Settings, UserCircle, LogOut, Wallet, TrendingUp, Menu, MessageSquare, PlusCircle, Globe } from 'lucide-react';
import Link from 'next/link';

function Header() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.push('/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };
    
    const navLinks = [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/trade", label: "Trade" },
        { href: "/markets", label: "Markets" },
        { href: "/wallet", label: "Wallet" },
    ];

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 md:px-6">
            <div className="flex items-center gap-4">
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="md:hidden shrink-0">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader>
                          <Logo />
                          <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                          <SheetDescription className="sr-only">Navigation links for mobile</SheetDescription>
                        </SheetHeader>
                        <nav className="grid gap-6 text-lg font-medium mt-6">
                            {navLinks.map(link => (
                                <Link key={link.label} href={link.href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                                    {link.label === "Dashboard" && <Home className="h-5 w-5" />}
                                    {link.label === "Trade" && <TrendingUp className="h-5 w-5" />}
                                    {link.label === "Markets" && <TrendingUp className="h-5 w-5" />}
                                    {link.label === "Wallet" && <Wallet className="h-5 w-5" />}
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </SheetContent>
                </Sheet>
                <div className="hidden md:flex">
                    <Logo />
                </div>
            </div>

            <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm font-medium">
                {navLinks.map(link => (
                    <Link key={link.label} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
                        {link.label}
                    </Link>
                ))}
            </nav>


            <div className="flex w-full items-center justify-end gap-2 md:ml-auto">
                <Button variant="ghost" className="flex">
                    <Wallet className="h-4 w-4 mr-2"/>
                    0.00 USD
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">Change language</span>
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full hidden md:flex">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://placehold.co/40x40.png" alt="@trader" data-ai-hint="trader avatar" />
                                <AvatarFallback>TR</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                           <UserCircle className="w-4 h-4 mr-2" /> Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                           <Settings className="w-4 h-4 mr-2" /> Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-500">
                           <LogOut className="w-4 h-4 mr-2" /> Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}

function BottomNav() {
    return(
        <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-border md:hidden">
            <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
                <Link href="/dashboard" className="inline-flex flex-col items-center justify-center px-5 hover:bg-accent text-primary">
                    <Home className="w-5 h-5 mb-1" />
                    <span className="text-xs">Home</span>
                </Link>
                <Link href="#" className="inline-flex flex-col items-center justify-center px-5 hover:bg-accent text-muted-foreground">
                    <Wallet className="w-5 h-5 mb-1" />
                    <span className="text-xs">Wallet</span>
                </Link>
                <button type="button" className="inline-flex flex-col items-center justify-center px-5 text-primary">
                    <div className="w-12 h-12 -mt-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg">
                       <PlusCircle className="w-6 h-6" />
                    </div>
                    <span className="text-xs mt-1">Trade</span>
                </button>
                <Link href="#" className="inline-flex flex-col items-center justify-center px-5 hover:bg-accent text-muted-foreground">
                    <TrendingUp className="w-5 h-5 mb-1" />
                    <span className="text-xs">Markets</span>
                </Link>
                <Link href="#" className="inline-flex flex-col items-center justify-center px-5 hover:bg-accent text-muted-foreground">
                    <MessageSquare className="w-5 h-5 mb-1" />
                    <span className="text-xs">Support</span>
                </Link>
            </div>
        </div>
    )
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-muted/40">
            <Header />
            <main className="flex-grow">{children}</main>
            <BottomNav />
        </div>
    );
}
