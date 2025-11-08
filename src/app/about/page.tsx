import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Leaf, Recycle, Heart } from 'lucide-react';

const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');

const AboutPage = () => {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-headline mb-4">Our Mission: Sustainability Meets Style</h1>
          <p className="text-xl text-foreground/80">
            At Vastra, we believe that fashion should not only be beautiful but also kind to our planet. Our tagline, "Wear with Pride," is a testament to our commitment to ethical practices and sustainable materials.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {aboutImage && (
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={1200}
                height={800}
                className="object-cover w-full h-full"
              />
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-3xl font-headline">From Seed to Wardrobe</h2>
            <p>
              We are dedicated to creating timeless pieces that you can cherish for years to come. Our journey begins with sourcing the finest organic and recycled materials, ensuring every fiber tells a story of responsibility. We partner with artisans and manufacturers who share our vision of a better future for fashion, guaranteeing fair wages and safe working conditions.
            </p>
            <p>
              Vastra is more than just a clothing brand; it's a movement towards conscious consumerism. We invite you to join us in making a difference, one garment at a time.
            </p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-headline mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <Leaf className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold font-body mb-2">Natural Materials</h3>
              <p className="text-foreground/80">We use materials like organic cotton, linen, and TENCEL™ that are renewable and biodegradable.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <Recycle className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold font-body mb-2">Ethical Production</h3>
              <p className="text-foreground/80">We ensure fair labor practices and safe working environments throughout our supply chain.</p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <Heart className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold font-body mb-2">Timeless Design</h3>
              <p className="text-foreground/80">Our clothes are designed to be versatile and durable, transcending fleeting trends.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
