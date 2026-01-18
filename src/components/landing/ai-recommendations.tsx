'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTransition, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getPropertyRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  userPreferences: z.string().min(20, 'Please describe your preferences in at least 20 characters.'),
  historicalData: z.string().min(20, 'Please describe your investment history in at least 20 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiRecommendations() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userPreferences: '',
      historicalData: '',
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      setRecommendations(null);
      const result = await getPropertyRecommendations(values);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.data) {
        setRecommendations(result.data.recommendations);
      }
    });
  };

  return (
    <section className="px-[10%] py-16 text-center">
      <h3 className="mb-4 text-3xl font-semibold uppercase tracking-wider text-secondary">
        AI-Powered Recommendations
      </h3>
      <p className="mx-auto mb-10 max-w-2xl text-gray-500">
        Let our AI analyze your profile to find the perfect investment properties tailored just for you.
      </p>

      <Card className="mx-auto max-w-4xl text-left">
        <CardHeader>
          <CardTitle>Get Your Custom Recommendations</CardTitle>
          <CardDescription>
            Tell us about your investment goals and past experiences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="userPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Investment Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I'm looking for high-yield rental properties in growing urban areas, with a budget under €100,000. I prefer long-term tenants over short-term vacation rentals.'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Investment History</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I have previously invested in two apartments in Valencia, one of which was a flip. My risk tolerance is moderate.'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Recommendations
              </Button>
            </form>
          </Form>

          {isPending && (
            <div className="mt-8 flex items-center justify-center">
              <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
              <p>Analyzing your profile...</p>
            </div>
          )}

          {recommendations && (
            <Alert className="mt-8">
              <AlertTitle>Your Personalized Recommendations</AlertTitle>
              <AlertDescription className="whitespace-pre-wrap">
                {recommendations}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
