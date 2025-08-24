
"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings, Bell, Search, UserCircle, ChevronDown, ArrowLeft } from 'lucide-react';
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

function SidebarMenuContent() {
    const { state } = useSidebar();
    const router = useRouter();
    const [isUsersOpen, setIsUsersOpen] = React.useState(true); // Default open on this page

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
                                <SidebarMenuButton tooltip={{ children: "Users" }} className="justify-between" isActive>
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
                                    <SidebarMenuButton asChild isActive>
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

export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className="bg-black min-h-dvh">
      <SidebarProvider>
        <Sidebar>
          <SidebarMenuContent />
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-slate-800 bg-black/80 backdrop-blur-lg px-4 md:px-6">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.back()}>
                      <ArrowLeft className="h-5 w-5" />
                  </Button>
                  <h1 className="text-xl font-semibold text-slate-200">Manage Users</h1>
              </div>
              <div className="flex flex-1 items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
                  <form className="ml-auto flex-1 sm:flex-initial hidden md:block">
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                          <Input
                          type="search"
                          placeholder="Search users..."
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
          {children}
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
