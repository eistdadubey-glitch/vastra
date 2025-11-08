'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { VirtualTryOnInput, VirtualTryOnOutput } from '@/ai/flows/virtual-try-on';
import { virtualTryOn } from '@/ai/flows/virtual-try-on';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  productSlug: z.string().min(1, "Please select a product."),
  userPhoto: z.any().refine(file => file instanceof File, "Please upload a photo of yourself."),
});

type FormValues = z.infer<typeof formSchema>;

async function getVirtualTryOn(input: { productSlug: string; photoDataUri: string; description: string; }): Promise<VirtualTryOnOutput> {
    'use server';

    const { productSlug, photoDataUri, description } = input;
    const product = products.find(p => p.slug === productSlug);
    if (!product) throw new Error("Product not found.");

    try {
        const response = await fetch(product.image);
        if (!response.ok) throw new Error(`Failed to fetch product image: ${response.statusText}`);
        
        const imageBuffer = await response.arrayBuffer();
        const base64Image = Buffer.from(imageBuffer).toString('base64');
        const mimeType = response.headers.get('content-type') || 'image/jpeg';
        const clothingItemDataUri = `data:${mimeType};base64,${base64Image}`;

        const aiInput: VirtualTryOnInput = {
            photoDataUri,
            clothingItemDataUri,
            description,
        };

        return await virtualTryOn(aiInput);
    } catch (error) {
        console.error(error);
        throw new Error("Failed to generate virtual try-on. The AI model might be busy. Please try again.");
    }
}


const VirtualTryOn = () => {
  const [result, setResult] = useState<VirtualTryOnOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [userPhotoPreview, setUserPhotoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });
  
  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setResult(null);

    try {
      const photoDataUri = await readFileAsDataURL(data.userPhoto);
      const product = products.find(p => p.slug === data.productSlug);
      if (!product) throw new Error("Selected product not found.");
      
      const serverInput = { 
        productSlug: data.productSlug, 
        photoDataUri,
        description: product.description,
      };

      const tryOnResult = await getVirtualTryOn(serverInput);
      setResult(tryOnResult);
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
    <div className="grid md:grid-cols-2 gap-12 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create Your Try-On</CardTitle>
          <CardDescription>Select a product and upload a photo of yourself to see how it fits.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="productSlug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a product to try on" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {products.map(p => <SelectItem key={p.slug} value={p.slug}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Controller
                control={form.control}
                name="userPhoto"
                render={({ field: { onChange, ...fieldProps }, fieldState }) => (
                  <FormItem>
                    <FormLabel>Your Photo</FormLabel>
                    <FormControl>
                        <Input
                            type="file"
                            accept="image/*"
                            {...fieldProps}
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    onChange(file);
                                    setUserPhotoPreview(URL.createObjectURL(file));
                                }
                            }}
                        />
                    </FormControl>
                    <FormMessage>{fieldState.error?.message}</FormMessage>
                  </FormItem>
                )}
              />
              {userPhotoPreview && <Image src={userPhotoPreview} alt="User preview" width={150} height={200} className="rounded-md object-cover mx-auto" />}
              <Button type="submit" disabled={loading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
                Virtually Try On
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        <h2 className="text-2xl font-headline">Your Virtual Fitting Room</h2>
        <div className="aspect-[3/4] w-full">
            {loading ? (
                <Card className="h-full flex items-center justify-center p-12 text-center text-muted-foreground">
                    <div>
                        <Loader2 className="mx-auto h-8 w-8 animate-spin mb-4" />
                        <p>Generating your virtual try-on...</p>
                    </div>
                </Card>
            ) : result?.generatedImage ? (
                <Card className="h-full overflow-hidden">
                    <Image src={result.generatedImage} alt="Virtual try-on result" width={600} height={800} className="object-cover w-full h-full" />
                </Card>
            ) : (
                <Card className="h-full flex items-center justify-center p-12 text-center text-muted-foreground">
                    <div>
                        <Sparkles className="mx-auto h-8 w-8 mb-4"/>
                        <p>Your try-on result will appear here.</p>
                    </div>
                </Card>
            )}
        </div>
        {result && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Fit Assessment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>{result.fitAssessment}</p>
                    <h3 className="font-bold font-body">Alternate Suggestions:</h3>
                    <p>{result.alternateSuggestions}</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
};

export default VirtualTryOn;
