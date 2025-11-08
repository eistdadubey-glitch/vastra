'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { StyleSuggestionsInput, StyleSuggestionsOutput } from '@/ai/flows/personalized-style-suggestions';
import { generateStyleSuggestions } from '@/ai/flows/personalized-style-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  stylePreferences: z.string().min(10, "Please describe your style in a bit more detail."),
  occasion: z.string().min(1, "Please select an occasion."),
  budget: z.string().min(2, "Please enter a budget."),
});

type FormValues = z.infer<typeof formSchema>;

async function getStyleSuggestions(input: StyleSuggestionsInput): Promise<StyleSuggestionsOutput> {
  'use server';
  try {
    return await generateStyleSuggestions(input);
  } catch (error) {
    console.error(error);
    throw new Error("Failed to generate style suggestions. The AI model might be busy. Please try again.");
  }
}

const StyleQuiz = () => {
  const [suggestions, setSuggestions] = useState<StyleSuggestionsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stylePreferences: "",
      occasion: "",
      budget: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setSuggestions(null);
    try {
      const result = await getStyleSuggestions(data);
      setSuggestions(result);
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: e.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Tell Us About Your Style</CardTitle>
          <CardDescription>The more details you provide, the better the recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="stylePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I love minimalist styles, neutral colors like beige and white, and comfortable fabrics. I'm looking for a casual weekend outfit."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="occasion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Occasion</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an occasion" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="formal">Formal</SelectItem>
                        <SelectItem value="vacation">Vacation</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ₹2000 - ₹2500" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate My Style
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-headline">Your Personalized Suggestions</h2>
        {loading && (
          <Card className="flex items-center justify-center p-12">
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin mb-4" />
              <p>Our AI stylist is crafting your look...</p>
            </div>
          </Card>
        )}
        {suggestions && (
          <Card className="bg-secondary/30">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Here's What We Found For You</CardTitle>
              <CardDescription>{suggestions.reasoning}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {suggestions.suggestions.map((item, index) => (
                  <div key={index}>
                    <h3 className="font-bold font-body">{item.item}</h3>
                    <p className="text-foreground/80">{item.description}</p>
                    {index < suggestions.suggestions.length - 1 && <Separator className="my-4" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
        {!loading && !suggestions && (
           <Card className="flex items-center justify-center p-12 text-center text-muted-foreground bg-card">
             <div>
                <Wand2 className="mx-auto h-8 w-8 mb-4"/>
                <p>Your style recommendations will appear here.</p>
             </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StyleQuiz;
