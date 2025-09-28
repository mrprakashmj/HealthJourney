// src/ai/flows/personalized-fitness-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized fitness recommendations based on user data and goals.
 *
 * - getPersonalizedRecommendations - A function that generates fitness recommendations.
 * - PersonalizedRecommendationsInput - The input type for the function.
 * - PersonalizedRecommendationsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  fitnessData: z.string().describe('User fitness data including activity history, sleep patterns, and heart rate data.'),
  fitnessGoals: z.string().describe('User fitness goals such as weight loss, muscle gain, or improved endurance.'),
  userPreferences: z.string().describe('User preferences for types of workouts, preferred times, and available equipment.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('Personalized fitness recommendations tailored to the user, including workout suggestions, intensity levels, and duration.'),
  rationale: z.string().describe('Explanation of why the recommendations were made, based on the user data and goals.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedFitnessRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFitnessRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a personal fitness coach. Analyze the user's fitness data, goals, and preferences to generate personalized workout recommendations.

Fitness Data: {{{fitnessData}}}
Fitness Goals: {{{fitnessGoals}}}
User Preferences: {{{userPreferences}}}

Provide specific workout suggestions, intensity levels, duration, and explain why these recommendations are suitable for the user.
`,
});

const personalizedFitnessRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFitnessRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
