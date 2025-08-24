import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
          <nav className="flex items-center gap-6 text-sm ml-6">
            <Link href="#features" className="text-foreground/60 transition-colors hover:text-foreground/80">
              বৈশিষ্ট্য
            </Link>
            <Link href="#pricing" className="text-foreground/60 transition-colors hover:text-foreground/80">
              মূল্য নির্ধারণ
            </Link>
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
                <Link href="#features" className="flex w-full items-center py-2 text-lg font-semibold">
                  বৈশিষ্ট্য
                </Link>
                <Link href="#pricing" className="flex w-full items-center py-2 text-lg font-semibold">
                  মূল্য নির্ধারণ
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost">লগইন করুন</Button>
          <Button>সাইন আপ করুন</Button>
        </div>
      </div>
    </header>
  );
}
