'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Loader2 } from 'lucide-react';

import { getRecommendationsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import type { PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-fitness-recommendations';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  fitnessData: z.string().min(10, 'Please provide more details about your activity.'),
  fitnessGoals: z.string().min(10, 'Please describe your fitness goals.'),
  userPreferences: z.string().min(10, 'Please tell us about your preferences.'),
});

export default function PersonalizedInsights() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedRecommendationsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessData: 'I run 3 times a week for 5km. My average heart rate is 140bpm. I sleep about 7 hours a night.',
      fitnessGoals: 'I want to lose 5kg and improve my running endurance for a 10k race.',
      userPreferences: 'I prefer morning workouts. I have access to a gym with basic equipment.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await getRecommendationsAction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }
  }

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-xl">Personalized Insights</CardTitle>
        </div>
        <CardDescription>Get AI-driven recommendations tailored to you.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="fitnessData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Fitness Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your recent activity, sleep, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fitnessGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Fitness Goals</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What do you want to achieve? (e.g., weight loss, muscle gain)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="userPreferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Preferences</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Any workout preferences, time constraints, or equipment?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Get Recommendations
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && (
        <CardContent>
             <Alert>
                <AlertTitle className="font-headline text-lg">Your Plan</AlertTitle>
                <AlertDescription className="mt-2 space-y-4">
                    <div>
                        <h4 className='font-semibold text-foreground'>Recommendations:</h4>
                        <p className="text-muted-foreground">{result.recommendations}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-foreground'>Rationale:</h4>
                        <p className="text-muted-foreground">{result.rationale}</p>
                    </div>
                </AlertDescription>
            </Alert>
        </CardContent>
      )}
    </Card>
  );
}
