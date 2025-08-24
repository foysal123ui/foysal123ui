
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
import { Bell, Home, Settings, UserCircle, LogOut, Wallet, TrendingUp, Menu, MessageSquare, PlusCircle, Globe, ArrowLeft, X, BarChart, Shield, KeyRound, ChevronRight, Trophy, DollarSign, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Badge } from '@/components/ui/badge';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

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
    
    const menuItems = [
        { href: "/dashboard", label: "Trading", icon: <TrendingUp className="w-5 h-5" /> },
        { href: "/wallet", label: "Finance", icon: <DollarSign className="w-5 h-5" /> },
        { href: "/markets", label: "Markets", icon: <BarChart className="w-5 h-5" /> },
        { href: "/profile", label: "Achievements", icon: <Trophy className="w-5 h-5" /> },
        { href: "#", label: "Chat", icon: <MessageSquare className="w-5 h-5" /> },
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
                            <SheetClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
                                <X className="h-4 w-4" />
                                <span className="sr-only">Close</span>
                            </SheetClose>
                        </SheetHeader>
                        <div className="flex h-full flex-col">
                            {/* Profile Section */}
                            <div className="p-4 space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <Avatar className="h-20 w-20 border-4 border-primary/50">
                                            <AvatarImage src={user?.photoURL || "https://placehold.co/100x100.png"} alt={userData?.username} data-ai-hint="trader avatar" />
                                            <AvatarFallback className="text-2xl">{userData?.username?.charAt(0).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs px-2 py-0.5 border-2 border-background">Beginner</Badge>
                                    </div>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-lg text-foreground">{userData?.username}</h3>
                                            {userData?.isVerified && <CheckCircle className="w-4 h-4 text-blue-500" />}
                                        </div>
                                        <p className="text-muted-foreground flex items-center gap-2"><UserCircle className="w-4 h-4" /> ID: {userData?.userId}</p>
                                        <p className="text-muted-foreground flex items-center gap-2"><Wallet className="w-4 h-4" /> {balanceFormatted}</p>
                                    </div>
                                </div>
                                <Button className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground font-bold py-3 text-base shadow-md hover:shadow-lg transition-shadow">
                                    <Wallet className="w-5 h-5 mr-2" />
                                    Deposit
                                </Button>
                            </div>

                            <Separator />
                            
                            {/* Navigation Menu */}
                            <nav className="flex-1 p-4">
                                <ul className="space-y-2">
                                    {menuItems.map(item => (
                                        <li key={item.label}>
                                            <Link href={item.href} className="flex items-center gap-4 p-3 rounded-lg text-foreground/80 hover:bg-muted hover:text-foreground transition-colors">
                                                {item.icon}
                                                <span className="font-medium">{item.label}</span>
                                            </Link>
                                        </li>
                                    ))}
                                     <li>
                                        <button onClick={handleLogout} className="w-full flex items-center gap-4 p-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors">
                                            <LogOut className="w-5 h-5" />
                                            <span className="font-medium">Logout</span>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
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
    const pathname = usePathname();
    const navItems = [
        { href: "/dashboard", label: "Home", icon: <Home className="w-5 h-5" /> },
        { href: "/wallet", label: "Wallet", icon: <Wallet className="w-5 h-5" /> },
        { href: "/trade", label: "Trade", icon: <PlusCircle className="w-6 h-6" /> },
        { href: "/markets", label: "Markets", icon: <TrendingUp className="w-5 h-5" /> },
        { href: "/profile", label: "Profile", icon: <UserCircle className="w-5 h-5" /> }
    ];

    return(
        <div className="fixed bottom-0 left-0 z-50 w-full h-20 bg-background/80 backdrop-blur-sm border-t border-border md:hidden">
            <div className="grid h-full max-w-lg grid-cols-5 mx-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    if (item.label === 'Trade') {
                        return (
                             <div key={item.label} className="flex items-center justify-center">
                                <Link href={item.href} className={cn(
                                    "flex flex-col items-center justify-center w-16 h-16 -mt-6 rounded-2xl text-primary-foreground transition-all duration-300",
                                    "bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/30",
                                    "hover:scale-105 hover:shadow-primary/40"
                                )}>
                                    {item.icon}
                                    <span className="text-xs font-bold">{item.label}</span>
                                </Link>
                            </div>
                        )
                    }
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "inline-flex flex-col items-center justify-center font-medium text-muted-foreground hover:text-primary transition-colors group"
                            )}
                        >
                            <div className={cn(
                                "p-2 rounded-xl transition-all duration-300 relative",
                                isActive ? "text-primary" : "text-muted-foreground",
                            )}>
                                <div className={cn(
                                  "absolute inset-0 rounded-xl transition-all duration-300",
                                  isActive ? "bg-primary/10" : "bg-transparent group-hover:bg-muted"
                                )}></div>
                                 <div className={cn(
                                  "absolute -top-2 left-1/2 -translate-x-1/2 h-1 w-8 rounded-full transition-all duration-300",
                                  isActive ? "bg-primary" : "bg-transparent"
                                )}></div>
                                {item.icon}
                            </div>
                            <span className={cn(
                                "text-xs transition-colors",
                                 isActive ? "text-primary font-semibold" : "text-muted-foreground"
                                )}>{item.label}</span>
                        </Link>
                    )
                })}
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

    
