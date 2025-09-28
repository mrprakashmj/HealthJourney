import { BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function StressManagement() {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-xl">Stress & Recovery</CardTitle>
          <BrainCircuit className="h-5 w-5 text-muted-foreground" />
        </div>
        <CardDescription>Current Stress Level: Low</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-around text-center">
            <div>
                <p className="text-xs text-muted-foreground">HRV</p>
                <p className="font-semibold text-lg">62 ms</p>
            </div>
             <div>
                <p className="text-xs text-muted-foreground">Readiness</p>
                <p className="font-semibold text-lg">91%</p>
            </div>
        </div>

        <Separator />

        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-sm text-center text-muted-foreground">
            Practice mindful breathing.
          </p>
          <div className="relative h-28 w-28 mt-2" aria-label="Breathing exercise visualizer">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-slow"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-primary/40 flex items-center justify-center animate-breathe">
                <p className="text-sm font-semibold text-primary-foreground">Breathe</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
