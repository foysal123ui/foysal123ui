'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GoogleButton } from '@/components/auth/google-button';
import { PasswordInput } from '@/components/auth/password-input';
import { Separator } from '@/components/ui/separator';

export default function RegisterPage() {
  return (
    <Card className="mx-auto w-full max-w-sm bg-secondary/50 border-border/50 animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-2xl font-bold font-headline">Registration</CardTitle>
        <CardDescription>
          Create your account to start trading.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" required />
        </div>
        <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput id="password" required />
        </div>
        <div className="space-y-4">
            <div className="flex items-start gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="text-sm text-muted-foreground -translate-y-px">
                    I confirm that I am over 18 years of age and that I accept the{' '}
                    <Link href="#" className="underline text-primary hover:text-primary/80">
                        terms of service
                    </Link>
                </Label>
            </div>
            <div className="flex items-start gap-3">
                <Checkbox id="us-citizen" />
                <Label htmlFor="us-citizen" className="text-sm text-muted-foreground -translate-y-px">
                    I declare and confirm that I am not a citizen or resident of the US for tax purposes.
                </Label>
            </div>
        </div>
        <p className="text-xs text-red-500/80">For regulatory reasons, we do not accept citizens or residents of the United States</p>
        <Button type="submit" className="w-full">
          Create an account
        </Button>
        <div className="relative my-2">
            <Separator />
            <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-secondary px-2 text-xs text-muted-foreground">OR</span>
        </div>
        <GoogleButton />
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline text-primary">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
