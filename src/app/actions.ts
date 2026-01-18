'use server';

import { propertyRecommendations } from '@/ai/flows/property-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  userPreferences: z.string().min(20, 'Please describe your preferences in at least 20 characters.'),
  historicalData: z.string().min(20, 'Please describe your investment history in at least 20 characters.'),
});

export async function getPropertyRecommendations(values: unknown) {
  const validatedFields = formSchema.safeParse(values);
  if (!validatedFields.success) {
    return { error: 'Invalid input.', details: validatedFields.error.flatten().fieldErrors };
  }

  try {
    const result = await propertyRecommendations(validatedFields.data);
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: 'An error occurred while getting recommendations. Please try again later.' };
  }
}
