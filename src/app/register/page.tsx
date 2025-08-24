'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/auth/password-input';

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-sm bg-background/80 backdrop-blur-sm border-border/20 animate-in fade-in-50 duration-500">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold font-headline">
          Signup Form
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Signup</Link>
          </Button>
        </div>
        <div className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="email" className="sr-only">Email</Label>
                <Input id="email" type="email" placeholder="Email Address" required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="password" className="sr-only">Password</Label>
                <PasswordInput id="password" placeholder="Password" required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="confirm-password" className="sr-only">Confirm Password</Label>
                <PasswordInput id="confirm-password" placeholder="Confirm password" required />
            </div>
        </div>
        <Button type="submit" className="w-full">
          Signup
        </Button>
        <div className="text-center text-sm">
          Already a member?{' '}
          <Link href="/login" className="underline font-semibold text-primary">
            Login now
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
