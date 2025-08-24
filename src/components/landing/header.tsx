import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetFooter } from '@/components/ui/sheet';
import { Menu, LogIn, UserPlus } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
        
        {/* Left Side: Logo and Language (conditionally hidden on mobile) */}
        <div className="flex items-center flex-1 md:flex-initial">
          <Logo />
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
              {link.label}
            </Link>
          ))}
        </nav>
        
        {/* Right side: Auth and Menu */}
        <div className="flex items-center justify-end gap-2 md:flex-1 md:justify-end">
            {/* Desktop Auth */}
            <div className="hidden md:flex items-center space-x-2">
                <Button variant="ghost">Login</Button>
                <Button>Sign Up</Button>
            </div>

            {/* Mobile Menu & Auth */}
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm p-0 flex flex-col bg-background">
                <SheetHeader className="p-4 border-b">
                    <div className="flex justify-between items-center">
                        <Logo />
                    </div>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto p-4">
                    <Accordion type="single" collapsible className="w-full">
                        {navLinks.map(link => (
                            <Link key={link.href} href={link.href} className="flex w-full items-center py-3 text-base font-semibold rounded-md hover:bg-muted px-3">
                                {link.label}
                            </Link>
                        ))}
                    </Accordion>
                </div>
                <SheetFooter className="p-4 border-t flex-col sm:flex-col sm:justify-start sm:space-x-0 space-y-2">
                   <Button variant="ghost" className="w-full justify-start">
                       <LogIn className="h-4 w-4 mr-2" />
                       Login
                   </Button>
                   <Button className="w-full justify-start">
                       <UserPlus className="h-4 w-4 mr-2" />
                       Sign Up
                   </Button>
                </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
