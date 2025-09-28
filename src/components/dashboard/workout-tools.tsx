import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const workouts = [
  {
    title: 'Morning Yoga Flow',
    duration: '30 min',
    type: 'Flexibility',
    imageId: 'workout-1'
  },
  {
    title: 'Full-Body Strength',
    duration: '45 min',
    type: 'Strength',
    imageId: 'workout-2'
  },
  {
    title: 'HIIT Cardio',
    duration: '20 min',
    type: 'Cardio',
    imageId: 'workout-3'
  },
];

export default function WorkoutTools() {
    const workoutImages = PlaceHolderImages.filter(img => img.id.startsWith('workout-'));

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Workout & Training Tools</CardTitle>
        <CardDescription>Build and save personalized exercise routines.</CardDescription>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workouts.map((workout) => {
          const image = workoutImages.find(img => img.id === workout.imageId);
          return (
            <Link href="#" key={workout.title} className="relative group overflow-hidden rounded-lg cursor-pointer">
                {image && (
                     <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={400}
                        data-ai-hint={image.imageHint}
                        className="object-cover w-full h-40 transition-transform duration-300 group-hover:scale-105"
                    />
                )}
              <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4">
                <h3 className="font-bold text-lg text-primary-foreground">{workout.title}</h3>
                <p className="text-sm text-primary-foreground/80">{workout.duration} • {workout.type}</p>
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
