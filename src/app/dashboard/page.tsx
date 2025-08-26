
"use client";

import React, { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { ref, onValue, query, limitToLast } from 'firebase/database';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowUp, ArrowDown, DollarSign, Bitcoin, Wallet, Activity, TrendingUp, MoreVertical, PlusCircle, UserCircle, Check, History as HistoryIcon, List, ArrowDownToLine, ArrowUpFromLine, BarChart, LayoutDashboard, Briefcase, Newspaper, Sparkles, LifeBuoy, Bot, Flame, Users, Trophy, Landmark, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface MarketData {
    id: string;
    name: string;
    type: 'Digital Crex' | 'Essensial' | 'Digital Stock';
    price: number;
    change: number;
    currency: string;
}

const MarketTypeIcon = ({ type }: { type: MarketData['type'] }) => {
    switch (type) {
        case 'Digital Crex':
            return <Bitcoin className="w-6 h-6 text-orange-400" />;
        case 'Essensial':
            return <Landmark className="w-6 h-6 text-blue-500" />;
        case 'Digital Stock':
            return <Activity className="w-6 h-6 text-green-500" />;
        default:
            const Icon = type as any;
            return <Icon className="w-6 h-6" />;
    }
};

const formatCurrency = (value: number, currency: string, decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value || 0);
};

function AccountCard({ username, balance }: { username?: string, balance?: number }) {
    const actions = [
        { label: 'Deposit', icon: <ArrowDownToLine className="w-5 h-5" /> },
        { label: 'Withdraw', icon: <ArrowUpFromLine className="w-5 h-5" /> },
        { label: 'Transactions', icon: <HistoryIcon className="w-5 h-5" />, href: "/transactions"},
        { label: 'Details', icon: <List className="w-5 h-5" />, href: "/profile"},
    ];

    const balanceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(balance || 0);

    return (
        <Card className="shadow-lg rounded-xl bg-card border-border">
            <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 cursor-pointer">
                        <UserCircle className="w-6 h-6 text-muted-foreground" />
                        <h3 className="font-semibold text-lg text-foreground">{username ? `${username}_01` : '00000002'}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="flex items-center gap-1 text-green-600 border-green-300 bg-green-50 dark:bg-green-900/50 dark:text-green-300 dark:border-green-500/50">
                          Main Account <Check className="w-4 h-4" />
                        </Badge>
                    </div>
                </div>
                <p className="text-3xl font-bold text-foreground mb-4">{balanceFormatted}</p>
                <div className="grid grid-cols-4 gap-2">
                    {actions.map(action => (
                        <Button key={action.label} variant="outline" className="bg-muted/50 hover:bg-muted border-foreground/10 rounded-lg h-16 w-full flex flex-col gap-1 items-center justify-center transition-all hover:border-primary/50 hover:text-primary" asChild>
                           <Link href={action.href || "#"}>
                             <div className="text-foreground group-hover:text-primary">{action.icon}</div>
                             <span className="text-xs text-muted-foreground font-medium">{action.label}</span>
                           </Link>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function AiTradingTools() {
    const tools = [
        { label: "AI Monthly News", icon: Newspaper },
        { label: "AI Today's News", icon: Flame },
        { label: "AI Support", icon: LifeBuoy },
        { label: "AI Chat", icon: Bot }
    ];

    return (
        <Card className="bg-card border-border shadow-md">
            <CardHeader>
                <CardTitle className="text-foreground">Get an edge with AI-powered insights and assistance</CardTitle>
                <CardDescription>Leverage our advanced AI tools to enhance your trading strategies, get timely support, and stay updated with the latest market news.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {tools.map((tool, index) => (
                         <div key={tool.label} className="group cursor-pointer">
                            <div className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl transition-all duration-300 bg-background/50 border-2 border-transparent hover:border-primary/50 hover:bg-muted">
                                <div className="relative w-16 h-16 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-primary/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                                    <div className="relative rounded-full p-4 bg-background/50 backdrop-blur-sm border border-foreground/10 shadow-inner">
                                        <tool.icon className="w-8 h-8 text-foreground animate-float" style={{ animationDelay: `${index * 150}ms` }} />
                                    </div>
                                    <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-primary bg-background rounded-full p-0.5" />
                                </div>
                                <span className="text-xs text-center font-semibold text-foreground transition-colors">
                                    {tool.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function DesktopQuickNav() {
    const navItems = [
        { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-8 h-8" /> },
        { href: "/markets", label: "Markets", icon: <TrendingUp className="w-8 h-8" /> },
        { href: "/trade", label: "Trade", icon: <PlusCircle className="w-8 h-8" /> },
        { href: "/performance", label: "Portfolio", icon: <Briefcase className="w-8 h-8" /> },
        { href: "/profile", label: "Profile", icon: <UserCircle className="w-8 h-8" /> }
    ];

    return (
        <Card className="hidden md:block shadow-md border-border">
            <CardContent className="p-4">
                <div className="grid grid-cols-5 gap-4">
                    {navItems.map(item => (
                        <Link href={item.href} key={item.label}>
                            <div className={cn(
                                "group flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300",
                                "bg-muted/50 hover:bg-primary/10"
                            )}>
                                <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                                    {item.icon}
                                </div>
                                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {item.label}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

const noticeContent = {
    en: {
        title: "Important Notice",
        description: "This platform is currently under development. Some features may not work as expected. Thank you for your understanding.",
        button: "I Understand",
    },
    bn: {
        title: "গুরুত্বপূর্ণ বিজ্ঞপ্তি",
        description: "এই প্ল্যাটফর্মটি বর্তমানেระหว่าง নির্মাণাধীন। কিছু বৈশিষ্ট্য সঠিকভাবে কাজ নাও করতে পারে। আপনার সহযোগিতার জন্য ধন্যবাদ।",
        button: "আমি বুঝতে পেরেছি",
    }
};

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [markets, setMarkets] = useState<MarketData[]>([]);
    const [showNotice, setShowNotice] = useState(false);
    const [noticeLanguage, setNoticeLanguage] = useState<'en' | 'bn'>('en');
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDocRef = ref(db, `users/${currentUser.uid}`);
                
                const unsubSnapshot = onValue(userDocRef, (snapshot) => {
                    if (snapshot.exists()) {
                        setUserData(snapshot.val());
                        setShowNotice(true); 
                    } else {
                        router.push('/login'); 
                    }
                    setLoading(false);
                }, (error) => {
                    console.error("Error fetching user data in real-time:", error);
                    setLoading(false);
                });
                
                const marketsRef = query(ref(db, 'markets'), limitToLast(3));
                const unsubMarkets = onValue(marketsRef, (snapshot) => {
                    const marketsData: MarketData[] = [];
                    if(snapshot.exists()){
                         snapshot.forEach(child => {
                            marketsData.push({ id: child.key!, ...child.val() });
                         });
                    }
                    setMarkets(marketsData.reverse());
                });

                return () => {
                     unsubSnapshot();
                     unsubMarkets();
                }
            } else {
                router.push('/login');
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [router]);
    
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    
    return (
        <div className="flex flex-col min-h-screen bg-background">
             <AlertDialog open={showNotice} onOpenChange={setShowNotice}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                            <AlertTriangle className="text-destructive"/> 
                            {noticeContent[noticeLanguage].title}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            {noticeContent[noticeLanguage].description}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="sm:justify-between">
                        <div className="flex gap-2">
                             <Button variant={noticeLanguage === 'en' ? 'default' : 'outline'} size="sm" onClick={() => setNoticeLanguage('en')}>English</Button>
                             <Button variant={noticeLanguage === 'bn' ? 'default' : 'outline'} size="sm" onClick={() => setNoticeLanguage('bn')}>বাংলা</Button>
                        </div>
                        <AlertDialogAction onClick={() => setShowNotice(false)}>
                            {noticeContent[noticeLanguage].button}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 pb-20 md:pb-8">
                {/* Welcome Message for Desktop */}
                <div className="hidden md:flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                            Welcome, {userData?.username || 'Trader'}!
                        </h1>
                        <p className="text-muted-foreground">Here is your trading overview for today.</p>
                    </div>
                    <Button className="hidden md:flex bg-primary hover:bg-primary/90">
                        <PlusCircle className="mr-2 h-4 w-4" /> New Trade
                    </Button>
                </div>
                
                {/* Account Card for Mobile & Desktop */}
                <AccountCard username={userData?.username} balance={userData?.balance} />

                {/* Desktop Quick Navigation */}
                <DesktopQuickNav />

                {/* Main Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="bg-card border-border shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
                                <Users className="h-5 w-5 text-foreground" />
                                Social Hub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="group cursor-pointer flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300 bg-muted/50 hover:bg-muted">
                                    <div className="text-foreground transition-transform duration-300 group-hover:scale-110">
                                        <Users className="w-8 h-8" />
                                    </div>
                                    <span className="text-sm font-semibold text-center text-foreground transition-colors">
                                        Social Profile
                                    </span>
                                </div>
                                <div className="group cursor-pointer flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300 bg-muted/50 hover:bg-muted">
                                    <div className="text-foreground transition-transform duration-300 group-hover:scale-110">
                                        <Trophy className="w-8 h-8" />
                                    </div>
                                    <span className="text-sm font-semibold text-center text-foreground transition-colors">
                                        Social Leaderboard
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-card border-border shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">24h P/L</CardTitle>
                            <DollarSign className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">$0.00</div>
                            <p className="text-xs text-muted-foreground">
                                0.00%
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="bg-card border-border shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Trades</CardTitle>
                            <TrendingUp className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">0</div>
                            <p className="text-xs text-muted-foreground">No trades yet</p>
                        </CardContent>
                    </Card>
                </div>

                <AiTradingTools />

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Recent Activity */}
                    <Card className="lg:col-span-3 bg-card border-border shadow-md">
                        <CardHeader>
                            <CardTitle className="text-lg text-foreground flex items-center gap-2">
                                <Activity className="h-5 w-5 text-primary"/> Recent Activity
                            </CardTitle>
                            <CardDescription>Your latest transactions and account events.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="flex items-center justify-center h-24 text-muted-foreground">
                                <p>No recent activity to display.</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Market Overview */}
                    <Card className="lg:col-span-2 bg-card border-border shadow-md">
                        <CardHeader>
                            <CardTitle className="text-lg text-foreground flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary"/> Market Overview
                            </CardTitle>
                             <CardDescription>Top assets by market cap.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {markets.length > 0 ? (
                                <ul className="space-y-4">
                                    {markets.map((item) => (
                                        <li key={item.id} className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <MarketTypeIcon type={item.type} />
                                                <div>
                                                    <p className="font-semibold text-foreground">{item.name}</p>
                                                    <p className="text-sm text-muted-foreground">{formatCurrency(item.price, item.currency, item.price < 1 ? 4 : 2)}</p>
                                                </div>
                                            </div>
                                            <Badge
                                                variant={item.change >= 0 ? 'default' : 'destructive'}
                                                className={cn(
                                                    'font-mono',
                                                    item.change >= 0 ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                                                )}
                                            >
                                                {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                                            </Badge>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="flex items-center justify-center h-24 text-muted-foreground">
                                    <p>No market data available.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}

    