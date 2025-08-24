import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Globe } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Header() {
  const navLinks = [
    { href: '#features', label: 'বৈশিষ্ট্য' },
    { href: '#pricing', label: 'মূল্য নির্ধারণ' },
    { href: '#about', label: 'আমাদের সম্পর্কে' },
    { href: '#faq', label: 'প্রশ্নাবলী' },
    { href: '#blog', label: 'ব্লগ' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="flex-1 items-center justify-center hidden md:flex">
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs sm:max-w-sm">
              <Logo />
              <div className="grid gap-4 py-6">
                {navLinks.map(link => (
                  <Link key={link.href} href={link.href} className="flex w-full items-center py-2 text-lg font-semibold">
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
            <span className="sr-only">ভাষা পরিবর্তন করুন</span>
          </Button>
          <Button variant="ghost" className="hidden sm:inline-flex">লগইন করুন</Button>
          <Button className="hidden sm:inline-flex">সাইন আপ করুন</Button>
        </div>
      </div>
    </header>
  );
}
