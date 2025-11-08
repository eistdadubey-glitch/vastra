import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const cartItems = [
  {
    id: '3',
    slug: 'flowing-green-dress',
    name: 'Flowing Green Dress',
    price: 2800.00,
    image: 'https://picsum.photos/seed/4/100/133',
    imageHint: 'green dress',
    quantity: 1,
    size: 'M'
  },
  {
    id: '6',
    slug: 'organic-cotton-tee',
    name: 'Organic Cotton Tee',
    price: 1500.00,
    image: 'https://picsum.photos/seed/7/100/133',
    imageHint: 'white t-shirt',
    quantity: 2,
    size: 'L'
  },
];

const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
const shipping = 100.00;
const total = subtotal + shipping;

const CartPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline">Shopping Cart</h1>
      </header>
      
      {cartItems.length === 0 ? (
        <div className="text-center">
          <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground mb-4"/>
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
          <Button asChild>
            <Link href="/collections">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{cartItems.length} items in your cart</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="divide-y">
                  {cartItems.map(item => (
                    <li key={item.id} className="flex gap-4 p-4 items-center">
                      <Image src={item.image} alt={item.name} data-ai-hint={item.imageHint} width={100} height={133} className="rounded-md" />
                      <div className="flex-grow">
                        <Link href={`/products/${item.slug}`} className="font-bold hover:text-primary">{item.name}</Link>
                        <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                        <p className="text-sm text-muted-foreground">Price: ₹{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                         <Input type="number" value={item.quantity} className="w-16 text-center" readOnly />
                      </div>
                      <p className="font-bold w-20 text-right">₹{(item.price * item.quantity).toFixed(2)}</p>
                      <Button variant="ghost" size="sm">Remove</Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>₹{shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Proceed to Checkout</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
