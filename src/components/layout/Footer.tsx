import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-foreground/80 font-headline">Wear with Pride</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 gap-8">
            <div>
              <h3 className="font-bold mb-4">Shop</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/collections" className="hover:text-primary transition-colors">All Collections</Link></li>
                <li><Link href="/collections?filter=summer" className="hover:text-primary transition-colors">Summer</Link></li>
                <li><Link href="/collections?filter=essentials" className="hover:text-primary transition-colors">Essentials</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">About Vastra</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-primary transition-colors">Our Mission</Link></li>
                <li><Link href="/reviews" className="hover:text-primary transition-colors">Customer Reviews</Link></li>
                <li><Link href="/stylist" className="hover:text-primary transition-colors">AI Stylist</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/support" className="hover:text-primary transition-colors">FAQ</Link></li>
                <li><Link href="/support" className="hover:text-primary transition-colors">Chat with us</Link></li>
                <li><Link href="/support" className="hover:text-primary transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Vastra. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook className="h-5 w-5" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5" /></a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
