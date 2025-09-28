
'use server';
import { getPersonalizedRecommendations, type PersonalizedRecommendationsInput } from '@/ai/flows/personalized-fitness-recommendations';
import { getFoodCalories, type FoodCaloriesInput } from '@/ai/flows/get-food-calories';


export async function getRecommendationsAction(input: PersonalizedRecommendationsInput) {
    try {
        const result = await getPersonalizedRecommendations(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to get recommendations.' };
    }
}

export async function getFoodCaloriesAction(input: FoodCaloriesInput) {
    try {
        const result = await getFoodCalories(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in getFoodCaloriesAction:', error);
        return { success: false, error: error.message || 'Failed to get food calories.' };
    }
}
