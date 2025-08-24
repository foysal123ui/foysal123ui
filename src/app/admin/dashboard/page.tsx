
"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings, Bell, Search, UserCircle, Activity, DollarSign, Server, ArrowUp, ArrowDown, UserPlus, ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer, Line, LineChart } from 'recharts';
import { Badge } from '@/components/ui/badge';
import React, { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';


const chartData = [
  { month: "January", users: 186 },
  { month: "February", users: 305 },
  { month: "March", users: 237 },
  { month: "April", users: 273 },
  { month: "May", users: 209 },
  { month: "June", users: 250 },
];

const chartConfig = {
  users: {
    label: "New Users",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const recentActivities = [
    {
        user: { name: 'Alex Johnson', avatar: 'https://placehold.co/40x40.png' },
        type: 'Registration',
        status: 'Completed',
        timestamp: '5 minutes ago',
        icon: <UserPlus className="text-green-400" />,
        details: 'User ID: ATP84F2A'
    },
    {
        user: { name: 'Maria Garcia', avatar: 'https://placehold.co/40x40.png' },
        type: 'High Volume Trade',
        status: 'Executed',
        timestamp: '15 minutes ago',
        icon: <DollarSign className="text-cyan-400" />,
        details: 'BTC/USD - $50,000'
    },
    {
        user: { name: 'System', avatar: null },
        type: 'Server Maintenance',
        status: 'Scheduled',
        timestamp: '1 hour ago',
        icon: <Server className="text-yellow-400" />,
        details: 'Scheduled for 02:00 AM UTC'
    },
    {
        user: { name: 'Ken Watanabe', avatar: 'https://placehold.co/40x40.png' },
        type: 'API Key Generated',
        status: 'Success',
        timestamp: '3 hours ago',
        icon: <Users className="text-purple-400" />,
        details: 'Pro Trader Plan'
    }
];

function SidebarMenuContent() {
    const { state } = useSidebar();
    const router = useRouter();
    const [isUsersOpen, setIsUsersOpen] = React.useState(false);

    const handleLogout = () => {
        localStorage.removeItem('admin_auth_token');
        router.push('/ai-admin-system');
    };

    return (
        <>
            <SidebarHeader>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                        <LayoutDashboard className="w-5 h-5 text-cyan-400" />
                    </div>
                    {state === 'expanded' && <span className="font-semibold text-lg text-slate-200">Admin CXT</span>}
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive tooltip={{ children: "Dashboard" }}>
                          <Link href="/admin/dashboard">
                            <LayoutDashboard />
                            <span>Dashboard</span>
                          </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <Collapsible open={isUsersOpen} onOpenChange={setIsUsersOpen}>
                        <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                                <SidebarMenuButton tooltip={{ children: "Users" }} className="justify-between">
                                    <div className="flex items-center gap-2">
                                        <Users />
                                        <span>Users</span>
                                    </div>
                                    {state === 'expanded' && <ChevronDown className={`h-4 w-4 transition-transform ${isUsersOpen ? 'rotate-180' : ''}`} />}
                                </SidebarMenuButton>
                            </CollapsibleTrigger>
                        </SidebarMenuItem>
                        <CollapsibleContent>
                             <SidebarMenu className="pl-6">
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild>
                                        <Link href="/admin/users">
                                          <span>All Users</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <span>Add New</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </CollapsibleContent>
                    </Collapsible>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={{ children: "Settings" }}>
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleLogout} tooltip={{ children: "Logout" }}>
                            <LogOut />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </>
    );
}


export default function AdminDashboardPage() {
  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {
    const usersCollection = collection(db, 'users');
    const unsubscribe = onSnapshot(usersCollection, (querySnapshot) => {
        setTotalUsers(querySnapshot.size);
    }, (error) => {
        console.error("Error fetching user count: ", error);
        // If there's a permission error, it will be caught here.
        // We will not display a toast, but just log it.
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-black min-h-dvh">
      <SidebarProvider>
        <Sidebar>
          <SidebarMenuContent />
        </Sidebar>
        
        <SidebarInset>
          {/* Header */}
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-slate-800 bg-black/80 backdrop-blur-lg px-4 md:px-6">
              <SidebarTrigger />
              <div className="flex-1">
                  <h1 className="text-xl font-semibold text-slate-200">Platform Overview</h1>
              </div>
              <div className="flex flex-1 items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
                  <form className="ml-auto flex-1 sm:flex-initial hidden md:block">
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                          <Input
                          type="search"
                          placeholder="Search users, trades..."
                          className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-slate-900 border-slate-700"
                          />
                      </div>
                  </form>
                  <Button variant="ghost" size="icon" className="rounded-full text-slate-400 hover:text-white hover:bg-slate-800">
                      <Bell className="h-5 w-5" />
                      <span className="sr-only">Toggle notifications</span>
                  </Button>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full">
                              <Avatar className="h-8 w-8 border-2 border-slate-700">
                                  <AvatarImage src="https://placehold.co/40x40.png" alt="@admin" data-ai-hint="administrator avatar" />
                                  <AvatarFallback>AD</AvatarFallback>
                              </Avatar>
                              <span className="sr-only">Toggle user menu</span>
                          </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-slate-900 border-slate-700 text-slate-200">
                          <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-slate-700"/>
                          <DropdownMenuItem className="cursor-pointer focus:bg-slate-800 flex items-center gap-2">
                            <UserCircle className="w-4 h-4" /> Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer focus:bg-slate-800 flex items-center gap-2">
                            <Settings className="w-4 h-4" /> Settings
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-slate-700"/>
                          <DropdownMenuItem className="text-red-400 cursor-pointer focus:bg-red-900/50 focus:text-red-300 flex items-center gap-2">
                            <LogOut className="w-4 h-4" /> Logout
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-slate-900/70 border-slate-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-slate-100">{totalUsers}</div>
                        <p className="text-xs text-green-400 flex items-center gap-1">+20.1% from last month <ArrowUp className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card className="bg-slate-900/70 border-slate-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Trading Volume (24h)</CardTitle>
                        <DollarSign className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-slate-100">$2,350,890.00</div>
                        <p className="text-xs text-green-400 flex items-center gap-1">+12.5% <ArrowUp className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card className="bg-slate-900/70 border-slate-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Live Trades</CardTitle>
                        <Activity className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-slate-100">+573</div>
                        <p className="text-xs text-red-400 flex items-center gap-1">-2.1% from last hour <ArrowDown className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card className="bg-slate-900/70 border-slate-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Server Status</CardTitle>
                        <Server className="h-4 w-4 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-400">Online</div>
                        <p className="text-xs text-slate-500">99.99% Uptime</p>
                    </CardContent>
                </Card>
              </div>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
                  <Card className="lg:col-span-3 bg-slate-900/70 border-slate-800">
                    <CardHeader>
                        <CardTitle className="text-cyan-400">User Growth</CardTitle>
                        <CardDescription>New users in the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig} className="h-[250px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                <ChartTooltip 
                                    cursor={false}
                                    content={<ChartTooltipContent 
                                        indicator="line" 
                                        labelClassName="text-slate-200"
                                        className="bg-slate-950 border-cyan-500/50" 
                                    />} 
                                />
                                <Legend />
                                <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2} dot={{r: 4, fill: "hsl(var(--primary))"}} activeDot={{ r: 8, style: {stroke: "hsl(var(--primary))"} }} />
                            </LineChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                    </CardContent>
                  </Card>
                  <Card className="lg:col-span-2 bg-slate-900/70 border-slate-800 flex flex-col">
                      <CardHeader>
                          <CardTitle className="text-cyan-400">Recent Activity</CardTitle>
                          <CardDescription>Latest platform events.</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-auto">
                          <div className="space-y-4">
                              {recentActivities.map((activity, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-slate-800 flex items-center justify-center">
                                        {activity.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-200">{activity.type}</p>
                                        <p className="text-xs text-slate-400">{activity.details}</p>
                                        <p className="text-xs text-slate-500 mt-1">{activity.timestamp}</p>
                                    </div>
                                    <Badge variant={activity.status === "Completed" || activity.status === "Executed" || activity.status === "Success" ? "default" : "secondary"} 
                                      className={
                                        activity.status === "Completed" || activity.status === "Executed" || activity.status === "Success"
                                        ? "bg-green-600/20 text-green-400 border-green-500/30"
                                        : "bg-yellow-600/20 text-yellow-400 border-yellow-500/30"
                                      }
                                    >
                                      {activity.status}
                                    </Badge>
                                </div>
                              ))}
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
