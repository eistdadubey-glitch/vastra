import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Star } from 'lucide-react';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');
const stylistQuizBg = PlaceHolderImages.find(p => p.id === 'stylist-quiz-bg');

const featuredProducts = products.slice(0, 3);

const testimonials = [
  {
    name: 'Sophie R.',
    avatar: 'https://picsum.photos/seed/11/100/100',
    text: "Vastra's quality is unmatched. I love knowing my clothes are sustainable and stylish. The AI stylist helped me discover my new favorite dress!",
    rating: 5,
  },
  {
    name: 'Liam K.',
    avatar: 'https://picsum.photos/seed/12/100/100',
    text: 'Finally, a brand that aligns with my values. The "Wear with Pride" tagline really resonates. The entire shopping experience was seamless.',
    rating: 5,
  },
  {
    name: 'Aisha J.',
    avatar: 'https://picsum.photos/seed/13/100/100',
    text: 'I used the virtual try-on and it was surprisingly accurate! It gave me the confidence to buy, and the fit was perfect. Highly recommend.',
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl p-8">
          <h1 className="text-4xl md:text-6xl font-headline mb-4 drop-shadow-md">Vastra: Wear with Pride</h1>
          <p className="text-lg md:text-xl mb-8 drop-shadow-sm">
            Discover sustainable fashion that reflects your unique personality. Beautifully crafted, ethically made.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/collections">
                Explore Collections <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-foreground">
              <Link href="/stylist">Find Your Style</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-12">Featured Essentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="link" className="text-lg text-accent hover:text-accent/80">
              <Link href="/collections">
                View All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-32 w-full text-center">
         {stylistQuizBg && (
          <Image
            src={stylistQuizBg.imageUrl}
            alt={stylistQuizBg.description}
            data-ai-hint={stylistQuizBg.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        <div className="relative z-10 container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline mb-4">Meet Your Personal AI Stylist</h2>
          <p className="max-w-2xl mx-auto text-lg mb-8">
            Unsure of your style? Take our interactive quiz and let our AI create a personalized wardrobe that tells your story.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/stylist">
              Take the Quiz <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline text-center mb-12">Words from Our Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col bg-card">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg font-bold">{testimonial.name}</CardTitle>
                      <div className="flex gap-0.5 text-yellow-500">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="link" className="text-lg text-accent hover:text-accent/80">
              <Link href="/reviews">
                More Customer Reviews <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
