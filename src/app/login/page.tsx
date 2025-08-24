
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Bot, Eye, EyeOff, ArrowLeft, User, Lock, Sparkles, LogIn } from 'lucide-react'
import Link from "next/link"
import { auth } from "@/lib/firebase"
import { signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"


export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const persistence = formData.rememberMe ? browserLocalPersistence : browserSessionPersistence;
      await setPersistence(auth, persistence);

      await signInWithEmailAndPassword(auth, formData.email, formData.password)
      toast({
        title: "Success",
        description: "Login successful! Redirecting to dashboard...",
      })
      // Redirect to dashboard after successful login
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Login error:", error)
      toast({
        title: "Login Failed",
        description: error.message || "An unknown error occurred.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-pink-900 p-4">
      <div className="w-full max-w-md">
        <Card className="bg-slate-900/80 backdrop-blur-xl border-pink-500/20 shadow-2xl rounded-3xl overflow-hidden text-foreground animate-scale-in">
          <CardHeader className="text-center p-8 border-b border-pink-500/20">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
                <LogIn className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
              Sign in to access your trading dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center space-x-2 text-muted-foreground font-medium">
                  <User className="w-4 h-4 text-pink-500" />
                  <span>Email Address</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-slate-800/60 border-pink-500/20 focus:border-pink-400 focus:ring-pink-400 rounded-xl py-3 px-4 placeholder-muted-foreground transition-all duration-300"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center space-x-2 text-muted-foreground font-medium">
                  <Lock className="w-4 h-4 text-pink-500" />
                  <span>Password</span>
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="bg-slate-800/60 border-pink-500/20 focus:border-pink-400 focus:ring-pink-400 rounded-xl py-3 px-4 pr-12 placeholder-muted-foreground transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-pink-400 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, rememberMe: checked as boolean })
                    }
                    className="border-pink-500/40 data-[state=checked]:bg-pink-600 data-[state=checked]:border-pink-600 rounded-md"
                  />
                  <Label htmlFor="remember" className="text-sm text-muted-foreground font-medium">
                    Remember me
                  </Label>
                </div>
                <Link href="/forgot-password" className="text-sm text-pink-400 hover:text-pink-300 font-medium transition-colors underline">
                  Forgot password?
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 shadow-lg hover:shadow-pink-500/40 transition-all duration-300 hover:scale-105 rounded-xl py-3 text-lg font-semibold"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                {"Don't have an account? "}
                <Link href="/register" className="text-pink-400 hover:text-pink-300 font-semibold transition-colors underline">
                  Create One
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
