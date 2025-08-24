
"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings, Bell, Search, PanelLeft, UserCircle } from 'lucide-react';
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
} from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function AdminDashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('admin_auth_token');
    router.push('/ai-admin-system');
  };

  return (
    <div className="bg-black min-h-dvh">
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                  <LayoutDashboard className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="font-semibold text-lg text-slate-200">Admin CXT</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip={{children: "Dashboard"}}>
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Users"}}>
                  <Users />
                  <span>Users</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{children: "Settings"}}>
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                  <SidebarMenuButton onClick={handleLogout} tooltip={{children: "Logout"}}>
                      <LogOut />
                      <span>Logout</span>
                  </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        
        <SidebarInset>
          {/* Header */}
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-slate-800 bg-black/80 backdrop-blur-lg px-4 md:px-6">
              <SidebarTrigger className="md:hidden" />
              <div className="flex-1">
                  <h1 className="text-xl font-semibold text-slate-200">Dashboard</h1>
              </div>
              <div className="flex flex-1 items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
                  <form className="ml-auto flex-1 sm:flex-initial hidden md:block">
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                          <Input
                          type="search"
                          placeholder="Search..."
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
                          <DropdownMenuItem onClick={handleLogout} className="text-red-400 cursor-pointer focus:bg-red-900/50 focus:text-red-300 flex items-center gap-2">
                            <LogOut className="w-4 h-4" /> Logout
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 md:p-10">
              <h2 className="text-3xl font-bold text-slate-100">Welcome, Admin</h2>
              <p className="text-slate-400 mt-2">Here's an overview of your platform's activity.</p>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all">
                      <h3 className="text-xl font-semibold text-cyan-400">Total Users</h3>
                      <p className="text-5xl font-bold mt-2 text-slate-100">1,234</p>
                  </div>
                  <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all">
                      <h3 className="text-xl font-semibold text-cyan-400">Active Sessions</h3>
                      <p className="text-5xl font-bold mt-2 text-slate-100">56</p>
                  </div>
                  <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500/50 transition-all">
                      <h3 className="text-xl font-semibold text-cyan-400">Server Status</h3>
                      <p className="text-5xl font-bold mt-2 text-green-400">Online</p>
                  </div>
              </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
