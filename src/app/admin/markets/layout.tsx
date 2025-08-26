
"use client";

import { Button } from '@/components/ui/button';
import { useRouter, usePathname } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings, Bell, Search, UserCircle, ChevronDown, ArrowLeft, CheckCircle, CircleSlash, FileCheck, Store, PlusSquare, PlayCircle, PauseCircle } from 'lucide-react';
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
import Link from 'next/link';
import React from 'react';
import { ThemeToggle } from '@/components/theme-toggle';

function SidebarMenuContent() {
    const { state } = useSidebar();
    const router = useRouter();
    const pathname = usePathname();
    const [isUsersOpen, setIsUsersOpen] = React.useState(false); 
    const [isMarketOpen, setIsMarketOpen] = React.useState(true); // Default open on this page

    const handleLogout = () => {
        localStorage.removeItem('admin_auth_token');
        router.push('/ai-admin-system');
    };
    
    const isUsersActive = pathname.startsWith('/admin/users');
    const isMarketActive = pathname.startsWith('/admin/markets');
    const isAddMarketActive = pathname === '/admin/markets/add';
    const isAllMarketActive = pathname === '/admin/markets';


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
                        <SidebarMenuButton asChild tooltip={{ children: "Dashboard" }}>
                          <Link href="/admin/dashboard">
                            <LayoutDashboard />
                            <span>Dashboard</span>
                          </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <Collapsible open={isUsersOpen} onOpenChange={setIsUsersOpen}>
                        <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                                <SidebarMenuButton tooltip={{ children: "Users" }} className="justify-between" isActive={isUsersActive}>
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
                                <SidebarMenuButton tooltip={{ children: "Markets" }} className="justify-between" isActive={isMarketActive}>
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
                                    <SidebarMenuButton asChild isActive={isAddMarketActive}>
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
                                    <SidebarMenuButton asChild isActive={isAllMarketActive}>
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

export default function MarketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className="bg-background min-h-dvh">
      <SidebarProvider>
        <Sidebar>
          <SidebarMenuContent />
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 md:px-6">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.back()}>
                      <ArrowLeft className="h-5 w-5" />
                  </Button>
                  <h1 className="text-xl font-semibold text-foreground">Manage Markets</h1>
              </div>
              <div className="flex flex-1 items-center justify-end gap-2 md:ml-auto">
                  <form className="ml-auto flex-1 sm:flex-initial hidden md:block">
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input
                          type="search"
                          placeholder="Search markets..."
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
                          <DropdownMenuSeparator/>
                          <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                            <UserCircle className="w-4 h-4" /> Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer flex items-center gap-2">
                            <Settings className="w-4 h-4" /> Settings
                          </DropdownMenuItem>
                          <DropdownMenuSeparator/>
                          <DropdownMenuItem className="text-red-500 focus:text-red-500 cursor-pointer flex items-center gap-2">
                            <LogOut className="w-4 h-4" /> Logout
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </div>
          </header>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
