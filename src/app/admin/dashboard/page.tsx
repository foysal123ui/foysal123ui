
"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings, Bell, Search, UserCircle, Activity, DollarSign, Server, ArrowUp, ArrowDown, UserPlus, ChevronDown, CheckCircle, CircleSlash, FileCheck, Store, PlusSquare, PlayCircle, PauseCircle } from 'lucide-react';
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
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '@/lib/firebase';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';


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
        icon: <UserPlus className="text-green-500" />,
        details: 'User ID: ATP84F2A'
    },
    {
        user: { name: 'Maria Garcia', avatar: 'https://placehold.co/40x40.png' },
        type: 'High Volume Trade',
        status: 'Executed',
        timestamp: '15 minutes ago',
        icon: <DollarSign className="text-blue-500" />,
        details: 'BTC/USD - $50,000'
    },
    {
        user: { name: 'System', avatar: null },
        type: 'Server Maintenance',
        status: 'Scheduled',
        timestamp: '1 hour ago',
        icon: <Server className="text-yellow-500" />,
        details: 'Scheduled for 02:00 AM UTC'
    },
    {
        user: { name: 'Ken Watanabe', avatar: 'https://placehold.co/40x40.png' },
        type: 'API Key Generated',
        status: 'Success',
        timestamp: '3 hours ago',
        icon: <Users className="text-purple-500" />,
        details: 'Pro Trader Plan'
    }
];

function SidebarMenuContent() {
    const { state } = useSidebar();
    const router = useRouter();
    const [isUsersOpen, setIsUsersOpen] = React.useState(false);
    const [isMarketOpen, setIsMarketOpen] = React.useState(false);

    const handleLogout = () => {
        localStorage.removeItem('admin_auth_token');
        router.push('/ai-admin-system');
    };

    return (
        <>
            <SidebarHeader>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                        <LayoutDashboard className="w-5 h-5 text-primary" />
                    </div>
                    {state === 'expanded' && <span className="font-semibold text-lg">Admin CXT</span>}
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
                                    <SidebarMenuButton asChild>
                                      <Link href="/admin/users/active">
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        <span>Active Users</span>
                                      </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <CircleSlash className="w-4 h-4 mr-2" />
                                        <span>Banned Users</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <FileCheck className="w-4 h-4 mr-2" />
                                        <span>Verification Requests</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </CollapsibleContent>
                    </Collapsible>
                    <Collapsible open={isMarketOpen} onOpenChange={setIsMarketOpen}>
                        <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                                <SidebarMenuButton tooltip={{ children: "Markets" }} className="justify-between">
                                    <div className="flex items-center gap-2">
                                        <Store />
                                        <span>Market Management</span>
                                    </div>
                                    {state === 'expanded' && <ChevronDown className={`h-4 w-4 transition-transform ${isMarketOpen ? 'rotate-180' : ''}`} />}
                                </SidebarMenuButton>
                            </CollapsibleTrigger>
                        </SidebarMenuItem>
                        <CollapsibleContent>
                            <SidebarMenu className="pl-6">
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild>
                                        <Link href="/admin/markets/add">
                                            <PlusSquare className="w-4 h-4 mr-2" />
                                            <span>Add Market</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <PlayCircle className="w-4 h-4 mr-2" />
                                        <span>Open Market</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <PauseCircle className="w-4 h-4 mr-2" />
                                        <span>Close Market</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                     <SidebarMenuButton asChild>
                                        <Link href="/admin/markets">
                                            <Store className="w-4 h-4 mr-2" />
                                            <span>All Market</span>
                                        </Link>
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
    const usersRef = ref(db, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
        if (snapshot.exists()) {
            setTotalUsers(Object.keys(snapshot.val()).length);
        } else {
            setTotalUsers(0);
        }
    }, (error) => {
        console.error("Error fetching user count: ", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-background min-h-dvh">
      <SidebarProvider>
        <Sidebar>
          <SidebarMenuContent />
        </Sidebar>
        
        <SidebarInset>
          {/* Header */}
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 md:px-6">
              <SidebarTrigger />
              <div className="flex-1">
                  <h1 className="text-xl font-semibold text-foreground">Platform Overview</h1>
              </div>
              <div className="flex flex-1 items-center justify-end gap-2 md:ml-auto">
                  <form className="ml-auto flex-1 sm:flex-initial hidden md:block">
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                          type="search"
                          placeholder="Search users, trades..."
                          className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-secondary border-border"
                          />
                      </div>
                  </form>
                  <ThemeToggle />
                  <Button variant="ghost" size="icon" className="rounded-full text-foreground/70 hover:text-foreground hover:bg-accent">
                      <Bell className="h-5 w-5" />
                      <span className="sr-only">Toggle notifications</span>
                  </Button>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full">
                              <Avatar className="h-8 w-8 border-2 border-border">
                                  <AvatarImage src="https://placehold.co/40x40.png" alt="@admin" data-ai-hint="administrator avatar" />
                                  <AvatarFallback>AD</AvatarFallback>
                              </Avatar>
                              <span className="sr-only">Toggle user menu</span>
                          </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                            <UserCircle className="w-4 h-4" /> Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                            <Settings className="w-4 h-4" /> Settings
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-500 focus:text-red-500 cursor-pointer flex items-center gap-2">
                            <LogOut className="w-4 h-4" /> Logout
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalUsers}</div>
                        <p className="text-xs text-green-500 flex items-center gap-1">+20.1% from last month <ArrowUp className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Trading Volume (24h)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$2,350,890.00</div>
                        <p className="text-xs text-green-500 flex items-center gap-1">+12.5% <ArrowUp className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Live Trades</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-red-500 flex items-center gap-1">-2.1% from last hour <ArrowDown className="h-3 w-3" /></p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Server Status</CardTitle>
                        <Server className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">Online</div>
                        <p className="text-xs text-muted-foreground">99.99% Uptime</p>
                    </CardContent>
                </Card>
              </div>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
                  <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="text-primary">User Growth</CardTitle>
                        <CardDescription>New users in the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[250px] w-full pl-0">
                         <ChartContainer config={chartConfig} className="w-full h-full">
                            <LineChart accessibilityLayer data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <ChartTooltip 
                                    cursor={false}
                                    content={<ChartTooltipContent indicator="line" />} 
                                />
                                <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2} dot={{r: 4, fill: "hsl(var(--primary))"}} activeDot={{ r: 8, style: {stroke: "hsl(var(--primary))"} }} />
                            </LineChart>
                        </ChartContainer>
                    </CardContent>
                  </Card>
                  <Card className="lg:col-span-2 flex flex-col">
                      <CardHeader>
                          <CardTitle className="text-primary">Recent Activity</CardTitle>
                          <CardDescription>Latest platform events.</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-auto">
                          <div className="space-y-4">
                              {recentActivities.map((activity, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-secondary flex items-center justify-center">
                                        {activity.icon}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-foreground">{activity.type}</p>
                                        <p className="text-xs text-muted-foreground">{activity.details}</p>
                                        <p className="text-xs text-muted-foreground/80 mt-1">{activity.timestamp}</p>
                                    </div>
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
