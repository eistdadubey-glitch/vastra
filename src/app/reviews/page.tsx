import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, Video } from "lucide-react";

const writtenReviews = [
  {
    name: 'Chloe M.',
    avatar: 'https://picsum.photos/seed/21/100/100',
    text: "The quality of the fabric is incredible. You can feel the difference. I'm so happy with my purchase and the fact that it's ethically made makes it even better. Will be buying more!",
    rating: 5,
    date: '2 weeks ago',
  },
  {
    name: 'David L.',
    avatar: 'https://picsum.photos/seed/22/100/100',
    text: "My new favorite shirt. It's comfortable, fits perfectly, and looks great. The style quiz was fun and led me to this gem. Fast shipping too.",
    rating: 5,
    date: '1 month ago',
  },
  {
    name: 'Priya S.',
    avatar: 'https://picsum.photos/seed/23/100/100',
    text: "Beautiful dress, but it ran a little larger than I expected. I exchanged it for a smaller size, and customer service was very helpful. The new size is perfect!",
    rating: 4,
    date: '1 month ago',
  },
  {
    name: 'Ben T.',
    avatar: 'https://picsum.photos/seed/24/100/100',
    text: "I appreciate the transparency of Vastra's supply chain. It's refreshing to see a brand so committed to sustainability. The clothes are fantastic, too.",
    rating: 5,
    date: '3 months ago',
  },
];


const ReviewsPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline">Customer Reviews</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          See what our community is saying about Vastra.
        </p>
      </header>
      
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-headline border-b pb-4">Written Reviews</h2>
            {writtenReviews.map((review, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-muted-foreground/50'}`} />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic">"{review.text}"</p>
                </CardContent>
              </Card>
            ))}
        </div>
        <div className="lg:col-span-1">
            <h2 className="text-3xl font-headline border-b pb-4 mb-8">Video Reviews</h2>
            <Card className="flex flex-col items-center justify-center h-64 text-center p-8 bg-muted/50">
                <Video className="h-16 w-16 text-muted-foreground mb-4"/>
                <h3 className="text-xl font-bold">Coming Soon</h3>
                <p className="text-muted-foreground">Watch our customers share their Vastra stories.</p>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
