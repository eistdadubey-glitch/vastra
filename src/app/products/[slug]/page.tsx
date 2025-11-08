import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export async function generateStaticParams() {
  return products.map(product => ({
    slug: product.slug,
  }));
}

const ProductPage = ({ params }: { params: { slug: string } }) => {
  const product = products.find(p => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(p => p.collection === product.collection && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="aspect-[3/4] overflow-hidden rounded-lg shadow-lg">
            <Image
              src={product.image}
              alt={product.name}
              data-ai-hint={product.imageHint}
              width={1200}
              height={1600}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl md:text-4xl font-headline">{product.name}</h1>
            <p className="text-2xl font-bold font-body">₹{product.price.toFixed(2)}</p>
            <p className="text-foreground/80 leading-relaxed">{product.description}</p>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="flex-1">
                <p className="text-sm font-medium mb-2">Size</p>
                <Select defaultValue="m">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="xs">XS</SelectItem>
                    <SelectItem value="s">S</SelectItem>
                    <SelectItem value="m">M</SelectItem>
                    <SelectItem value="l">L</SelectItem>
                    <SelectItem value="xl">XL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium mb-2">Quantity</p>
                <div className="flex items-center border rounded-md">
                   <Button variant="ghost" size="icon" className="h-10 w-10"><Minus className="h-4 w-4"/></Button>
                   <span className="w-8 text-center font-bold">1</span>
                   <Button variant="ghost" size="icon" className="h-10 w-10"><Plus className="h-4 w-4"/></Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Heart className="mr-2 h-5 w-5" /> Wishlist
              </Button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h2 className="text-3xl font-headline text-center mb-12">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(related => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
