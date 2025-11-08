import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

const CollectionsPage = () => {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline">Our Collections</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Explore our range of sustainable clothing, designed with intention and crafted to last.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;
