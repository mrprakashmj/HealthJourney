'use server';
/**
 * @fileOverview A flow to calculate the calories of a food item.
 *
 * - getFoodCalories - A function that returns the calorie count for a given food.
 * - FoodCaloriesInput - The input type for the function.
 * - FoodCaloriesOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FoodCaloriesInputSchema = z.object({
  foodName: z.string().describe('The name of the food item to calculate calories for.'),
});
export type FoodCaloriesInput = z.infer<typeof FoodCaloriesInputSchema>;

const FoodCaloriesOutputSchema = z.object({
  foodName: z.string().describe('The name of the food item.'),
  calories: z.number().describe('The estimated number of calories in the food item for a standard serving size.'),
});
export type FoodCaloriesOutput = z.infer<typeof FoodCaloriesOutputSchema>;

export async function getFoodCalories(input: FoodCaloriesInput): Promise<FoodCaloriesOutput> {
  return foodCaloriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'foodCaloriesPrompt',
  input: {schema: FoodCaloriesInputSchema},
  output: {schema: FoodCaloriesOutputSchema},
  prompt: `You are a nutrition expert. Given the food name, provide the estimated calorie count for a standard serving size.

Food Name: {{{foodName}}}

Return only the food name and the estimated calories.
`,
});

const foodCaloriesFlow = ai.defineFlow(
  {
    name: 'foodCaloriesFlow',
    inputSchema: FoodCaloriesInputSchema,
    outputSchema: FoodCaloriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
