import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetFooter } from '@/components/ui/sheet';
import { Menu, LogIn, UserPlus } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Header() {
  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#about', label: 'About Us' },
    { href: '#faq', label: 'FAQ' },
    { href: '#blog', label: 'Blog' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center flex-1 md:flex-initial">
          <Logo />
        </div>
        
        {/* Navigation links for desktop */}
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm font-medium">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
              {link.label}
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center justify-end gap-2 flex-1">
            <div className="hidden md:flex items-center space-x-2">
                {/* Desktop Login and Sign Up buttons */}
                <Button variant="ghost" asChild><Link href="/login">Login</Link></Button>
                <Button asChild><Link href="/register">Sign Up</Link></Button>
            </div>

            <div className="flex md:hidden items-center space-x-2">
                <Button variant="ghost" size="sm" asChild>
                    {/* Mobile Login button */}
                    <Link href="/login">
                        <LogIn className="h-4 w-4 mr-1" />
                        Login
                    </Link>
                </Button>
                <Button size="sm" asChild>
                    <Link href="/register">
                        {/* Mobile Sign Up button */}
                        <UserPlus className="h-4 w-4 mr-1" />
                        Sign Up
                    </Link>
                </Button>
            </div>
            {/* Mobile Sheet Menu */}

            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm p-0 flex flex-col bg-background">
                  <SheetHeader className="p-4 border-b">
                      <Logo />
                  </SheetHeader>
                  {/* Navigation links for mobile */}
                  <div className="flex-1 overflow-y-auto p-4">
                      <nav className="flex flex-col gap-4">
                          {/* Navigation links for mobile */}
                          {navLinks.map(link => (
                              <Link key={link.href} href={link.href} className="text-foreground/80 hover:text-foreground transition-colors">
                                  {link.label}
                              </Link>
                          ))}
                      </nav>
                      {/* Additional space below mobile links */}
                  </div>
                  <SheetFooter className="p-4 border-t flex-col sm:flex-col sm:space-x-0 space-y-2">
                    <Button variant="ghost" className="w-full justify-start" asChild>
                      <Link href="/login">
                          <LogIn className="h-4 w-4 mr-2" />
                          Login
                      </Link>
                    </Button>
                    <Button className="w-full justify-start" asChild>
                      <Link href="/register">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Sign Up
                      </Link>
                    </Button>
                  </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
