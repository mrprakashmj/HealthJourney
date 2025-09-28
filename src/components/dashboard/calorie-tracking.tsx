
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Flame, Loader2, Trash2, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { getFoodCaloriesAction } from '@/app/actions';
import type { FoodCaloriesOutput } from '@/ai/flows/get-food-calories';
import { useUser, useFirestore, useMemoFirebase, useCollection, useDoc } from '@/firebase';
import { doc, collection, addDoc, serverTimestamp, query, where, limit, orderBy, deleteDoc } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const formSchema = z.object({
  foodName: z.string().min(2, 'Please enter a food name.'),
});

type CalorieIntake = {
    id: string;
    totalCalories: number;
    calorieLimit: number;
    date: any;
};

type FoodLog = {
    id: string;
    foodName: string;
    calories: number;
    timestamp: any;
}

type UserProfile = {
    weightKg?: number;
};

export default function CalorieTracking() {
  const [isLoading, setIsLoading] = useState(false);
  const [foodResult, setFoodResult] = useState<FoodCaloriesOutput | null>(null);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);
  const { data: userProfile } = useDoc<UserProfile>(userDocRef);

  const [calorieLimit, setCalorieLimit] = useState(2000);

  useEffect(() => {
    if (userProfile?.weightKg) {
      // A common rough estimate for maintenance calories is 25-30 kcal per kg of body weight.
      // We'll use 28 as a middle ground. This is a very rough estimate.
      const suggestedLimit = Math.round(userProfile.weightKg * 28);
      setCalorieLimit(suggestedLimit);
    }
  }, [userProfile?.weightKg]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const calorieIntakeQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return query(
        collection(firestore, `users/${user.uid}/calorieIntake`), 
        where('date', '>=', today),
        orderBy('date', 'desc'),
        limit(1)
    );
  }, [firestore, user?.uid]);

  const { data: calorieIntakeData, isLoading: intakeLoading } = useCollection<CalorieIntake>(calorieIntakeQuery);
  const dailyIntake = calorieIntakeData?.[0];

  useEffect(() => {
    if (dailyIntake?.calorieLimit) {
      setCalorieLimit(dailyIntake.calorieLimit);
    } else if (dailyIntake && !dailyIntake.calorieLimit && userProfile?.weightKg) {
      const intakeDocRef = doc(firestore, `users/${user.uid}/calorieIntake`, dailyIntake.id);
      updateDocumentNonBlocking(intakeDocRef, { calorieLimit });
    }
  }, [dailyIntake, userProfile, firestore, user?.uid, calorieLimit]);

  const foodLogQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid || !dailyIntake?.id) return null;
    return query(
        collection(firestore, `users/${user.uid}/calorieIntake/${dailyIntake.id}/foodLog`),
        orderBy('timestamp', 'desc'),
        limit(10)
    );
  }, [firestore, user?.uid, dailyIntake?.id]);

  const { data: foodLog, isLoading: foodLogLoading } = useCollection<FoodLog>(foodLogQuery);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      foodName: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setFoodResult(null);
    const response = await getFoodCaloriesAction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setFoodResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }
  }

  const handleAddFood = async () => {
    if (!foodResult || !user || !firestore) return;
  
    let intakeId = dailyIntake?.id;
  
    if (dailyIntake) {
      const intakeDocRef = doc(firestore, `users/${user.uid}/calorieIntake`, dailyIntake.id);
      const newTotal = (dailyIntake.totalCalories || 0) + foodResult.calories;
      updateDocumentNonBlocking(intakeDocRef, { totalCalories: newTotal });
    } else {
      const newIntake = {
        totalCalories: foodResult.calories,
        calorieLimit: calorieLimit,
        date: serverTimestamp(),
        userId: user.uid,
      };
      // Use non-blocking write and get the promise for the new document reference
      const newIntakeDocRefPromise = addDocumentNonBlocking(collection(firestore, `users/${user.uid}/calorieIntake`), newIntake);
      const newIntakeDocRef = await newIntakeDocRefPromise;
      if (newIntakeDocRef) {
        intakeId = newIntakeDocRef.id;
      }
    }
  
    if (intakeId) {
      const foodLogColRef = collection(firestore, `users/${user.uid}/calorieIntake/${intakeId}/foodLog`);
      addDocumentNonBlocking(foodLogColRef, {
        foodName: foodResult.foodName,
        calories: foodResult.calories,
        timestamp: serverTimestamp(),
      });
    }
  
    toast({
      title: 'Food Added',
      description: `${foodResult.foodName} (${foodResult.calories} kcal) has been added to your log.`,
    });
    setFoodResult(null);
    form.reset();
  };
  
  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = parseInt(e.target.value, 10);
    if (!isNaN(newLimit)) {
      setCalorieLimit(newLimit);
       if (dailyIntake) {
           const intakeDocRef = doc(firestore, `users/${user.uid}/calorieIntake`, dailyIntake.id);
           updateDocumentNonBlocking(intakeDocRef, { calorieLimit: newLimit });
       }
    }
  }

  const handleDeleteFood = (foodItem: FoodLog) => {
    if (!user || !firestore || !dailyIntake) return;

    const foodLogDocRef = doc(firestore, `users/${user.uid}/calorieIntake/${dailyIntake.id}/foodLog`, foodItem.id);
    deleteDocumentNonBlocking(foodLogDocRef);

    const intakeDocRef = doc(firestore, `users/${user.uid}/calorieIntake`, dailyIntake.id);
    const newTotal = Math.max(0, (dailyIntake.totalCalories || 0) - foodItem.calories);
    updateDocumentNonBlocking(intakeDocRef, { totalCalories: newTotal });

     toast({
      title: 'Food Removed',
      description: `${foodItem.foodName} has been removed from your log.`,
    });
  }
  
  const handleClearResult = () => {
    setFoodResult(null);
    form.reset();
  }

  const currentCalories = dailyIntake?.totalCalories || 0;
  const currentLimit = calorieLimit;
  const progress = Math.min((currentCalories / currentLimit) * 100, 100);

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Flame className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline text-xl">Calorie Tracking</CardTitle>
        </div>
        <CardDescription>Calculate and track your daily calorie intake.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <div className='flex justify-between items-baseline mb-1'>
                <p className="text-sm font-medium text-muted-foreground">Daily Intake</p>
                <div className='flex items-baseline gap-1'>
                    <input type="number" value={currentLimit} onChange={handleLimitChange} className="w-20 bg-transparent text-right font-semibold text-sm text-primary focus:outline-none focus:ring-1 focus:ring-primary rounded-md px-1" />
                     <span className="text-sm text-muted-foreground">kcal limit</span>
                </div>
            </div>
            <Progress value={progress} className="w-full h-3" />
            <p className="text-right text-xs text-muted-foreground mt-1">
                {currentCalories.toLocaleString()} / {currentLimit.toLocaleString()} kcal
            </p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
            <FormField
              control={form.control}
              name="foodName"
              render={({ field }) => (
                <FormItem>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input placeholder="e.g., '1 apple' or 'slice of pizza'" {...field} />
                    </FormControl>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Calculate'}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
        {foodResult && (
          <div className="p-4 bg-secondary rounded-lg flex items-center justify-between">
            <div>
              <p className="font-semibold">{foodResult.foodName}</p>
              <p className="text-muted-foreground">{foodResult.calories} kcal</p>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={handleAddFood}>Add to Log</Button>
              <Button variant="ghost" size="icon" onClick={handleClearResult}>
                <X className="h-4 w-4" />
                <span className="sr-only">Clear result</span>
              </Button>
            </div>
          </div>
        )}
         {(foodLogLoading || intakeLoading) && <div className="text-center text-muted-foreground">Loading log...</div>}
         {foodLog && foodLog.length > 0 && (
            <div className='space-y-2 pt-2'>
                <h4 className='font-semibold text-sm'>Recent Entries</h4>
                <ul className='space-y-1 text-sm text-muted-foreground'>
                {foodLog.map((item) => (
                    <li key={item.id} className='flex justify-between items-center group'>
                        <span>{item.foodName}</span>
                        <div className="flex items-center gap-2">
                            <span>{item.calories} kcal</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => handleDeleteFood(item)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Delete</span>
                            </Button>
                        </div>
                    </li>
                ))}
                </ul>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
