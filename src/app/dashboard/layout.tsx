
"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/logo';
import { Bell, Home, Settings, UserCircle, LogOut, Wallet, TrendingUp, Menu, MessageSquare, PlusCircle, Globe, ArrowLeft, X, BarChart, Shield, KeyRound, ChevronRight, Trophy } from 'lucide-react';
import Link from 'next/link';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Badge } from '@/components/ui/badge';
import { usePathname } from 'next/navigation';

function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDocRef = doc(db, 'users', currentUser.uid);
                
                const unsubscribeSnapshot = onSnapshot(userDocRef, (doc) => {
                    if (doc.exists()) {
                        setUserData(doc.data());
                    } else {
                         router.push('/login');
                    }
                }, (error) => {
                    console.error("Error fetching user data:", error);
                    router.push('/login');
                });

                // Return the snapshot listener's unsubscribe function
                return () => unsubscribeSnapshot();
            } else {
                setUser(null);
                setUserData(null);
                router.push('/login');
            }
        });

        // Return the auth listener's unsubscribe function
        return () => unsubscribeAuth();
    }, [router]);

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
    
    const topProfiteers = [
        { name: "CryptoKing", profit: "+$12,580", volume: "$1.2M", avatar: "https://placehold.co/40x40.png" },
        { name: "QueenOfCoins", profit: "+$9,820", volume: "$850K", avatar: "https://placehold.co/40x40.png" },
        { name: "SatoshiJr", profit: "+$7,150", volume: "$620K", avatar: "https://placehold.co/40x40.png" },
        { name: "LamboTrader", profit: "+$5,500", volume: "$480K", avatar: "https://placehold.co/40x40.png" },
        { name: "DiamondHands", profit: "+$4,200", volume: "$350K", avatar: "https://placehold.co/40x40.png" },
    ];

    const balanceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(userData?.balance || 0);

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
                    <SheetContent side="left" className="p-0 bg-background text-foreground border-border w-full max-w-sm">
                        <SheetHeader className="p-4 border-b border-border">
                            <SheetTitle className="sr-only">Sidebar Menu</SheetTitle>
                             <div className="flex items-center justify-between">
                                <Link href="/dashboard">
                                    <Logo />
                                </Link>
                                <SheetClose asChild>
                                  <Button variant="ghost" size="icon">
                                    <X className="w-5 h-5" />
                                  </Button>
                                </SheetClose>
                            </div>
                        </SheetHeader>
                        <div className="flex h-full flex-col">
                            <div className="p-6 flex flex-col items-center">
                                <Avatar className="h-24 w-24 mb-4 border-4 border-border">
                                    <AvatarImage src={user?.photoURL || "https://placehold.co/100x100.png"} alt={userData?.username} data-ai-hint="trader avatar" />
                                    <AvatarFallback className="bg-muted text-foreground text-3xl">
                                        {userData?.username ? userData.username.charAt(0).toUpperCase() : 'T'}
                                    </AvatarFallback>
                                </Avatar>
                                <h3 className="text-2xl font-bold mt-1 text-foreground">{userData?.username || 'Trader'}</h3>
                                <p className="text-muted-foreground">{userData?.email}</p>
                                <Badge variant="secondary" className="mt-4">
                                    <span className="relative flex h-2 w-2 mr-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    Level 0 Verified
                                </Badge>
                                
                                <div className="w-full mt-6 text-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-muted-foreground">Profile Completion</span>
                                        <span className="font-medium text-primary">40%</span>
                                    </div>
                                    <Progress value={40} className="h-2 bg-secondary [&>div]:bg-gradient-to-r from-purple-500 to-blue-500"/>
                                    <div className="flex justify-between mt-2 text-muted-foreground">
                                        <span>Member Since: {user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</span>
                                    </div>
                                    <Link href="/profile" className="flex items-center justify-center gap-2 mt-4 text-primary hover:text-primary/80">
                                        Complete Profile <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                            
                            <Separator className="bg-border my-2" />
                            
                            <div className="flex-1 p-4">
                                <h3 className="text-lg font-semibold text-foreground mb-4 px-2 flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-400" /> Top Profiteers</h3>
                                <ul className="space-y-3">
                                    {topProfiteers.map((trader, index) => (
                                        <li key={index} className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary">
                                            <Avatar className="h-10 w-10 border-2 border-border">
                                                <AvatarImage src={trader.avatar} alt={trader.name} data-ai-hint="trader avatar" />
                                                <AvatarFallback>{trader.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <p className="font-semibold text-foreground">{trader.name}</p>
                                                <p className="text-sm text-muted-foreground">Vol: {trader.volume}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-green-500">{trader.profit}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                             <div className="p-4 mt-auto border-t border-border">
                                <Button onClick={handleLogout} className="w-full bg-secondary hover:bg-red-500/10 text-red-500 hover:text-red-600">
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Logout
                                </Button>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
                <div className="hidden md:flex">
                    <Link href="/">
                      <Logo />
                    </Link>
                </div>
            </div>

            <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm font-medium">
                {navLinks.map(link => (
                    <Link key={link.label} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
                        {link.label}
                    </Link>
                ))}
            </nav>


            <div className="flex items-center justify-end gap-2 flex-1 md:ml-auto">
                <Button variant="ghost" className="hidden md:flex">
                    <Wallet className="h-4 w-4 mr-2"/>
                    {balanceFormatted}
                </Button>
                 <Button variant="ghost" className="flex md:hidden">
                    <Wallet className="h-4 w-4 mr-2"/>
                    {balanceFormatted}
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
                                <AvatarImage src={user?.photoURL || "https://placehold.co/40x40.png"} alt={userData?.username} data-ai-hint="trader avatar" />
                                <AvatarFallback>TR</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                           <Link href="/profile" className="flex items-center cursor-pointer">
                             <UserCircle className="w-4 h-4 mr-2" /> Profile
                           </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                           <Settings className="w-4 h-4 mr-2" /> Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-500 cursor-pointer">
                           <LogOut className="w-4 h-4 mr-2" /> Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}

function BottomNav() {
    const navItems = [
        { href: "/dashboard", label: "Home", icon: <Home className="w-5 h-5 mb-1" /> },
        { href: "/wallet", label: "Wallet", icon: <Wallet className="w-5 h-5 mb-1" /> },
        { href: "/trade", label: "Trade", icon: <PlusCircle className="w-5 h-5 mb-1" /> },
        { href: "/markets", label: "Markets", icon: <TrendingUp className="w-5 h-5 mb-1" /> },
        { href: "/profile", label: "Profile", icon: <UserCircle className="w-5 h-5 mb-1" /> }
    ];

    return(
        <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-border md:hidden">
            <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
                {navItems.map((item, index) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={`inline-flex flex-col items-center justify-center px-5 hover:bg-accent ${index === 0 ? 'text-primary' : 'text-muted-foreground'}`}
                    >
                        {item.icon}
                        <span className="text-xs">{item.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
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
