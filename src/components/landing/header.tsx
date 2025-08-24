import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetFooter } from '@/components/ui/sheet';
import { Menu, Globe, X, LogIn } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
        {/* Desktop Logo */}
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        {/* Desktop Nav */}
        <div className="flex-1 items-center justify-center hidden md:flex">
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        
        {/* Mobile Left: Logo and Language */}
        <div className="flex items-center md:hidden flex-1">
          <Logo />
          <Button variant="ghost" size="icon" className="ml-2">
            <Globe className="h-5 w-5" />
            <span className="sr-only">ভাষা পরিবর্তন করুন</span>
          </Button>
        </div>

        {/* Mobile Right: Auth and Menu */}
        <div className="flex items-center justify-end md:hidden">
          <Button variant="ghost" size="sm" className="mr-2">
            <LogIn className="h-4 w-4 mr-1" />
            লগইন
          </Button>
          <Button size="sm" className="mr-2">সাইন আপ</Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm p-0 flex flex-col">
              <SheetHeader className="p-4 border-b">
                 <div className="flex justify-between items-center">
                    <Logo />
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Close Menu</span>
                        </Button>
                    </SheetTrigger>
                 </div>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto">
                <Accordion type="single" collapsible className="w-full">
                  <div className="flex flex-col p-4 gap-2">
                    {navLinks.map(link => (
                      <Link key={link.href} href={link.href} className="flex w-full items-center py-3 text-base font-semibold rounded-md hover:bg-muted px-3">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </Accordion>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Right: Auth */}
        <div className="hidden md:flex items-center justify-end space-x-2">
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
            <span className="sr-only">ভাষা পরিবর্তন করুন</span>
          </Button>
          <div className="hidden sm:flex items-center space-x-2">
            <Button variant="ghost">লগইন করুন</Button>
            <Button>সাইন আপ করুন</Button>
          </div>
        </div>
      </div>
    </header>
  );
}