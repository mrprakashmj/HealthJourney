import { Bike, Dumbbell, PersonStanding, Waves } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const activities = [
  { name: 'Swimming', icon: Waves, value: '1,200 m', time: '45 min' },
  { name: 'Cycling', icon: Bike, value: '15 km', time: '60 min' },
  { name: 'Yoga', icon: PersonStanding, value: 'Beginner Flow', time: '30 min' },
  { name: 'Strength', icon: Dumbbell, value: 'Full Body', time: '55 min' },
];

export default function ActivityTracking() {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Multi-Sport Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {activities.map((activity) => (
            <div key={activity.name} className="flex flex-col items-center justify-center p-4 bg-secondary rounded-lg text-center transition-transform hover:scale-105">
              <activity.icon className="h-8 w-8 text-primary mb-2" />
              <p className="font-semibold text-sm">{activity.name}</p>
              <p className="text-muted-foreground text-xs mt-1">{activity.value}</p>
              <p className="text-muted-foreground text-xs">{activity.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
