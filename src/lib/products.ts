import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
  collection: 'Summer' | 'Essentials' | 'Winter';
};

const getImageUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
const getImageHint = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageHint || '';

export const products: Product[] = [
  {
    id: '1',
    slug: 'beige-linen-shirt',
    name: 'Beige Linen Shirt',
    description: 'A timeless staple, our linen shirt is crafted from 100% organic European flax. Breathable, durable, and effortlessly elegant.',
    price: 89.99,
    image: getImageUrl('product-1'),
    imageHint: getImageHint('product-1'),
    collection: 'Essentials',
  },
  {
    id: '2',
    slug: 'woven-cotton-tote',
    name: 'Woven Cotton Tote',
    description: 'Handwoven from organic cotton, this versatile tote bag is perfect for daily use. Strong, spacious, and stylish.',
    price: 45.00,
    image: getImageUrl('product-2'),
    imageHint: getImageHint('product-2'),
    collection: 'Essentials',
  },
  {
    id: '3',
    slug: 'flowing-green-dress',
    name: 'Flowing Green Dress',
    description: "Make a statement with our flowing dress in an earthy green hue. Made from TENCEL™ Lyocell, it's as gentle on the planet as it is on your skin.",
    price: 120.00,
    image: getImageUrl('product-3'),
    imageHint: getImageHint('product-3'),
    collection: 'Summer',
  },
  {
    id: '4',
    slug: 'sustainable-trousers',
    name: 'Sustainable Trousers',
    description: 'Chic and comfortable, these trousers are made from a blend of recycled polyester and organic cotton. Perfect for work or weekend.',
    price: 95.50,
    image: getImageUrl('product-4'),
    imageHint: getImageHint('product-4'),
    collection: 'Essentials',
  },
  {
    id: '5',
    slug: 'recycled-wool-sweater',
    name: 'Recycled Wool Sweater',
    description: 'Stay warm in our cozy sweater, knitted from recycled Italian wool. A classic design that will last for seasons to come.',
    price: 150.00,
    image: getImageUrl('product-5'),
    imageHint: getImageHint('product-5'),
    collection: 'Winter',
  },
  {
    id: '6',
    slug: 'organic-cotton-tee',
    name: 'Organic Cotton Tee',
    description: 'The perfect white tee, made from 100% GOTS-certified organic cotton. Soft, breathable, and designed for a perfect fit.',
    price: 35.00,
    image: getImageUrl('product-6'),
    imageHint: getImageHint('product-6'),
    collection: 'Essentials',
  },
];
