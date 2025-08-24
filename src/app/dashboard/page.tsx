
"use client";

import React, { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowUp, ArrowDown, DollarSign, Bitcoin, Wallet, Activity, TrendingUp, MoreVertical, PlusCircle, UserCircle, Check, History as HistoryIcon, List, ArrowDownToLine, ArrowUpFromLine, BarChart, LayoutDashboard, Briefcase, Newspaper, Sparkles, LifeBuoy, Bot, Flame, Users, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';


const marketData = [
    { name: 'Bitcoin', price: '$68,234.56', change: '+2.5%', changeType: 'increase', icon: <Bitcoin className="w-6 h-6 text-orange-400" /> },
    { name: 'Ethereum', price: '$3,543.89', change: '-1.2%', changeType: 'decrease', icon: <svg className="w-6 h-6 text-gray-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.75l-6.25 10.5L12 17.5l6.25-5.25L12 1.75zM5.75 13.25L12 22.25l6.25-9-6.25 5.25-6.25-5.25z"/></svg> },
    { name: 'Solana', price: '$150.12', change: '+5.8%', changeType: 'increase', icon: <svg className="w-6 h-6 text-purple-400" viewBox="0 0 24 24" fill="currentColor"><path d="M4.64 10.42c-.25 0-.48.1-.64.29a.88.88 0 00-.29.65c0 .26.1.5.29.66.16.17.39.28.64.28.25 0 .48-.1.64-.28.17-.17.28-.4.28-.66 0-.25-.1-.5-.28-.65a.88.88 0 00-.64-.29zm5.32-2.5c-.26 0-.5.1-.66.28a.9.9 0 00-.28.66c0 .25.1.48.28.64.17.16.4.29.66.29.26 0 .5-.1.66-.29.18-.16.29-.39.29-.64a.9.9 0 00-.29-.66c-.16-.16-.4-.28-.66-.28zm-5.32 5.02c-.25 0-.48.1-.64.28a.88.88 0 00-.29.65c0 .26.1.5.29.66.16.17.39.28.64.28.25 0 .48-.1.64-.28.17-.17.28-.4.28-.66 0-.25-.1-.5-.28-.65a.88.88 0 00-.64-.29zm5.32 2.52c-.26 0-.5.1-.66.28a.9.9 0 00-.28.66c0 .25.1.48.28.64.17.16.4.29.66.29.26 0 .5-.1.66-.29.18-.16.29-.39.29-.64a.9.9 0 00-.29-.66c-.16-.16-.4-.28-.66-.28zm5.32-2.52c-.25 0-.48.1-.64.28a.88.88 0 00-.29.65c0 .26.1.5.29.66.16.17.39.28.64.28.25 0 .48-.1.64-.28.17-.17.28-.4.28-.66 0-.25-.1-.5-.28-.65a.88.88 0 00-.64-.29zm-2.66-5.02c-.26 0-.5.1-.66.28a.9.9 0 00-.28.66c0 .25.1.48.28.64.17.16.4.29.66.29.26 0 .5-.1.66-.29.18-.16.29-.39.29-.64a.9.9 0 00-.29-.66c-.16-.16-.4-.28-.66-.28zm5.32-2.5c-.25 0-.48.1-.64.28a.88.88 0 00-.29.65c0 .26.1.5.29.66.16.17.39.28.64.28.25 0 .48-.1.64-.28.17-.17.28-.4.28-.66 0-.25-.1-.5-.28-.65a.88.88 0 00-.64-.29zM9.96 18.2c-.26 0-.5.1-.66.28a.9.9 0 00-.28.66c0 .25.1.48.28.64.17.16.4.29.66.29.26 0 .5-.1.66-.29.18-.16.29-.39.29-.64a.9.9 0 00-.29-.66c-.16-.16-.4-.28-.66-.28zm-2.66-5.01c-.25 0-.48.1-.64.28a.88.88 0 00-.29.65c0 .26.1.5.29.66.16.17.39.28.g4.28.25 0 .48-.1.64-.28.17-.17.28-.4.28-.66 0-.25-.1-.5-.28-.65a.88.88 0 00-.64-.29z"/></svg> },
];

const recentActivities = [
    { type: 'Buy', asset: 'BTC', amount: '0.05 BTC', value: '$3,411.72', time: '15 mins ago' },
    { type: 'Sell', asset: 'ETH', amount: '1.2 ETH', value: '$4,252.67', time: '2 hours ago' },
    { type: 'Deposit', asset: 'USD', amount: '$5,000.00', value: '', time: '1 day ago' },
];

function AccountCard({ username, balance }: { username?: string, balance?: number }) {
    const actions = [
        { label: 'Deposit', icon: <ArrowDownToLine className="w-5 h-5" /> },
        { label: 'Withdraw', icon: <ArrowUpFromLine className="w-5 h-5" /> },
        { label: 'History', icon: <HistoryIcon className="w-5 h-5" /> },
        { label: 'Details', icon: <List className="w-5 h-5" /> },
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
                        <div key={action.label} className="flex flex-col items-center justify-center gap-2">
                            <Button variant="outline" className="bg-muted/50 hover:bg-muted border-foreground/10 rounded-lg h-16 w-full flex flex-col gap-1 items-center justify-center transition-all hover:border-primary/50 hover:text-primary">
                                <div className="text-foreground group-hover:text-primary">{action.icon}</div>
                                <span className="text-xs text-muted-foreground font-medium">{action.label}</span>
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function AiTradingTools() {
    const tools = [
        { label: "AI Monthly News", icon: Newspaper, gradient: "from-blue-500 to-cyan-400" },
        { label: "AI Today's News", icon: Flame, gradient: "from-orange-500 to-amber-400" },
        { label: "AI Support", icon: LifeBuoy, gradient: "from-emerald-500 to-green-400" },
        { label: "AI Chat", icon: Bot, gradient: "from-purple-500 to-pink-500" }
    ];

    return (
        <Card className="shadow-lg rounded-xl bg-card border-border">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Sparkles className="w-5 h-5" />
                    AI Trading Tools
                </CardTitle>
                <CardDescription>Get an edge with AI-powered insights and assistance.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {tools.map(tool => (
                         <div key={tool.label} className="group cursor-pointer">
                            <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300 bg-muted/50 hover:bg-primary/10">
                                <div className={cn(
                                    "relative w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110",
                                    tool.gradient
                                )}>
                                    <tool.icon className="w-6 h-6" />
                                    <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-white bg-primary rounded-full p-0.5" />
                                </div>
                                <span className="text-xs text-center font-semibold text-foreground group-hover:text-primary transition-colors">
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

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDocRef = doc(db, 'users', currentUser.uid);
                
                const unsubSnapshot = onSnapshot(userDocRef, (doc) => {
                    if (doc.exists()) {
                        setUserData(doc.data());
                    } else {
                        router.push('/login'); 
                    }
                    setLoading(false);
                }, (error) => {
                    console.error("Error fetching user data in real-time:", error);
                    setLoading(false);
                });

                return () => unsubSnapshot(); // Cleanup snapshot listener
            } else {
                router.push('/login');
                setLoading(false);
            }
        });

        return () => unsubscribe(); // Cleanup auth listener
    }, [router]);
    
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    
    const balanceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(userData?.balance || 0);


    return (
        <div className="flex flex-col min-h-screen bg-background">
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
                    <Card className="bg-card border-primary/20 shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-primary flex items-center gap-2">
                                <Users className="h-5 w-5 text-primary" />
                                Social Hub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="group cursor-pointer flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300 bg-muted/50 hover:bg-primary/10">
                                    <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                                        <Users className="w-8 h-8" />
                                    </div>
                                    <span className="text-sm font-semibold text-center text-foreground group-hover:text-primary transition-colors">
                                        Social Profile
                                    </span>
                                </div>
                                <div className="group cursor-pointer flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors duration-300 bg-muted/50 hover:bg-primary/10">
                                    <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                                        <Trophy className="w-8 h-8" />
                                    </div>
                                    <span className="text-sm font-semibold text-center text-foreground group-hover:text-primary transition-colors">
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
                            <div className="space-y-4">
                                {recentActivities.map((activity, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.type === 'Buy' ? 'bg-green-500/10' : activity.type === 'Sell' ? 'bg-red-500/10' : 'bg-blue-500/10'}`}>
                                                {activity.type === 'Buy' && <ArrowDown className="w-5 h-5 text-green-500" />}
                                                {activity.type === 'Sell' && <ArrowUp className="w-5 h-5 text-red-500" />}
                                                {activity.type === 'Deposit' && <Wallet className="w-5 h-5 text-blue-500" />}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-foreground">{activity.type} {activity.asset}</p>
                                                <p className="text-sm text-muted-foreground">{activity.time}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-foreground">{activity.amount}</p>
                                            <p className="text-sm text-muted-foreground">{activity.value}</p>
                                        </div>
                                    </div>
                                ))}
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
                            <ul className="space-y-4">
                                {marketData.map((item) => (
                                    <li key={item.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {item.icon}
                                            <div>
                                                <p className="font-semibold text-foreground">{item.name}</p>
                                                <p className="text-sm text-muted-foreground">{item.price}</p>
                                            </div>
                                        </div>
                                        <Badge
                                            variant={item.changeType === 'increase' ? 'default' : 'destructive'}
                                            className={`${item.changeType === 'increase' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}
                                        >
                                            {item.change}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
