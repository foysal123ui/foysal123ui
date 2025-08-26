
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { KeyRound, ShieldCheck } from "lucide-react"
import { auth, db } from "@/lib/firebase"
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, setPersistence, browserSessionPersistence, User } from "firebase/auth"
import { ref, get, set } from "firebase/database"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("admin@cxt.com")
  const [password, setPassword] = useState("123456")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleLoginOrRegister = async (): Promise<User> => {
    await setPersistence(auth, browserSessionPersistence);
    try {
      // First, try to sign in
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error: any) {
      // If user not found, create a new user
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found') {
        toast({
          title: "Admin User Not Found",
          description: "Creating a new admin account...",
        });
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return userCredential.user;
      } else {
        // For other errors (like wrong password), throw them
        throw error;
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Step 1: Login or Register the user in Firebase Auth
      const user = await handleLoginOrRegister();

      // Step 2: Check and set the admin role in Realtime Database
      const adminRef = ref(db, `admins/${user.uid}`);
      const adminSnapshot = await get(adminRef);

      if (!adminSnapshot.exists()) {
        // This write operation is now allowed by the updated database rules
        await set(adminRef, { email: user.email, role: 'admin', createdAt: new Date().toISOString() });
        toast({
          title: "Admin Account Initialized",
          description: "Your admin role has been created in the database.",
        });
      }
      
      toast({
        title: "Success",
        description: "Admin login successful. Redirecting...",
      })

      // Step 3: Redirect to the dashboard only after all async operations are complete
      router.push("/admin/dashboard")

    } catch (error: any) {
       toast({
        title: "Authentication Failed",
        description: error.message || "An unexpected error occurred. Please check credentials or network.",
        variant: "destructive",
      })
      console.error("Admin Login Error: ", error);
    } finally {
        setLoading(false)
    }
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-black p-4">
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
