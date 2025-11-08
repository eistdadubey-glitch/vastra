import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden flex flex-col h-full group">
      <CardHeader className="p-0">
        <Link href={`/products/${product.slug}`}>
          <div className="aspect-[3/4] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              data-ai-hint={product.imageHint}
              width={600}
              height={800}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-medium font-body leading-tight mb-2">
          <Link href={`/products/${product.slug}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{product.collection}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold">₹{product.price.toFixed(2)}</p>
        <Button asChild variant="outline">
          <Link href={`/products/${product.slug}`}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
