import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LifeBuoy, Mail, MessageSquare, Phone } from "lucide-react";

const faqs = [
  {
    question: "What is Vastra's return policy?",
    answer: "We offer a 30-day return policy for all unworn and unwashed items with tags still attached. Please visit our returns portal to initiate a return."
  },
  {
    question: "How do I care for my sustainable garments?",
    answer: "We recommend washing in cold water and line drying to preserve the quality of the fabric and reduce energy consumption. Specific care instructions are also available on each product page."
  },
  {
    question: "Where are your products made?",
    answer: "All our products are ethically made in certified factories that we partner with closely. We believe in full transparency and you can learn more about our supply chain on our 'About Us' page."
  },
  {
    question: "How does the AI Stylist work?",
    answer: "Our AI Stylist uses a combination of your quiz answers and fashion AI to recommend items that match your style, preferences, and the occasion you're dressing for. It's like having a personal shopper at your fingertips!"
  },
];

const SupportPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline">Customer Support</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          We're here to help! Find answers to your questions or get in touch with our team.
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-headline mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left font-bold">{faq.question}</AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="lg:col-span-1 space-y-8">
           <h2 className="text-3xl font-headline">Contact Us</h2>
           <Card>
              <CardHeader className="flex-row items-center gap-4">
                  <MessageSquare className="h-8 w-8 text-primary"/>
                  <CardTitle>Chatbot</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-muted-foreground mb-4">Get instant answers from our AI assistant.</p>
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Start Chat</Button>
              </CardContent>
           </Card>
           <Card>
              <CardHeader className="flex-row items-center gap-4">
                  <Mail className="h-8 w-8 text-primary"/>
                  <CardTitle>Email Support</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-muted-foreground">Get in touch with our team via email.</p>
                  <a href="mailto:support@vastra.com" className="font-bold text-accent hover:underline">support@vastra.com</a>
              </CardContent>
           </Card>
           <Card>
              <CardHeader className="flex-row items-center gap-4">
                  <Phone className="h-8 w-8 text-primary"/>
                  <CardTitle>Phone Support</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-muted-foreground">Mon-Fri, 9am-5pm EST</p>
                  <p className="font-bold text-accent">1-800-555-0199</p>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
