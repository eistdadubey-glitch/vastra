import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
}

const Logo = ({ className }: LogoProps) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-foreground group", className)}>
      <Leaf className="h-7 w-7 text-primary group-hover:animate-pulse" />
      <span className="text-2xl font-headline font-medium tracking-wide">Vastra</span>
    </Link>
  );
};

export default Logo;
