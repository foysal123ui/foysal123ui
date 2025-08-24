
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { KeyRound, ShieldCheck } from "lucide-react"

// Hardcoded Admin Credentials
const ADMIN_EMAIL = "admin@cxt.com"
const ADMIN_PASSWORD = "supersecretpassword"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      toast({
        title: "Success",
        description: "Admin login successful. Redirecting...",
      })
      // In a real app, you'd use a more secure session management system.
      // For this requirement, we'll use localStorage.
      localStorage.setItem("admin_auth_token", "true")
      router.push("/admin/dashboard")
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      })
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-slate-900 p-4">
      <Card className="w-full max-w-sm bg-slate-950 border-cyan-500/20 shadow-2xl shadow-cyan-500/10 rounded-2xl">
        <CardHeader className="text-center p-6">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-cyan-900 rounded-full flex items-center justify-center border border-cyan-500/30">
              <ShieldCheck className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-cyan-300">
            Admin Access Panel
          </CardTitle>
          <CardDescription className="text-slate-500 mt-2">
            Secure login for authorized personnel only.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-400 font-medium">
                Admin Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-900 border-slate-700 focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-3 px-4 text-white"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-400 font-medium">
                Admin Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-900 border-slate-700 focus:border-cyan-400 focus:ring-cyan-400 rounded-lg py-3 px-4 text-white"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-700 hover:to-teal-600 shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 rounded-lg py-3 text-base font-semibold text-white"
              disabled={loading}
            >
              {loading ? "Authenticating..." : "Secure Login"}
              <KeyRound className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
