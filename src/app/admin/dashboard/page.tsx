
"use client";

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Users, Settings } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('admin_auth_token');
    router.push('/ai-admin-system');
  };

  return (
    <div className="flex min-h-dvh">
      <aside className="w-64 bg-slate-950 p-6 flex flex-col border-r border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400 mb-8">Admin Panel</h1>
        <nav className="flex flex-col space-y-4">
          <Button variant="ghost" className="justify-start text-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-300">
            <LayoutDashboard className="mr-3" />
            Dashboard
          </Button>
          <Button variant="ghost" className="justify-start text-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-300">
            <Users className="mr-3" />
            Users
          </Button>
           <Button variant="ghost" className="justify-start text-lg text-slate-300 hover:bg-slate-800 hover:text-cyan-300">
            <Settings className="mr-3" />
            Settings
          </Button>
        </nav>
        <div className="mt-auto">
           <Button onClick={handleLogout} className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold text-slate-200">Welcome, Admin</h2>
        <p className="text-slate-400 mt-2">This is your secure dashboard.</p>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Placeholder cards for admin stats */}
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-semibold text-cyan-400">Total Users</h3>
                <p className="text-4xl font-bold mt-2">1,234</p>
            </div>
             <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-semibold text-cyan-400">Active Sessions</h3>
                <p className="text-4xl font-bold mt-2">56</p>
            </div>
             <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-semibold text-cyan-400">Server Status</h3>
                <p className="text-4xl font-bold mt-2 text-green-400">Online</p>
            </div>
        </div>
      </main>
    </div>
  );
}
