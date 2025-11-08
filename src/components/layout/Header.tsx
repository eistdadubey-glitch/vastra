"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/collections', label: 'Collections' },
  { href: '/stylist', label: 'AI Stylist' },
  { href: '/try-on', label: 'Virtual Try-On' },
  { href: '/about', label: 'About Us' },
];

const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-foreground/80"
      )}
      onClick={() => setMobileMenuOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => <NavLink key={link.href} {...link} />)}
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
          <Link href="/login"><Button variant="ghost" size="icon"><User className="h-5 w-5" /></Button></Link>
          <Link href="/cart"><Button variant="ghost" size="icon"><ShoppingCart className="h-5 w-5" /></Button></Link>
        </div>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs p-0">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between p-4 border-b">
                   <Logo />
                   <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                    </Button>
                   </SheetTrigger>
                </div>
                <nav className="flex flex-col p-4 gap-4">
                  {navLinks.map(link => <NavLink key={link.href} {...link} />)}
                </nav>
                <div className="mt-auto p-4 border-t flex items-center justify-around">
                    <Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}><Button variant="ghost" size="icon"><User className="h-5 w-5" /></Button></Link>
                    <Link href="/cart" onClick={() => setMobileMenuOpen(false)}><Button variant="ghost" size="icon"><ShoppingCart className="h-5 w-5" /></Button></Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
