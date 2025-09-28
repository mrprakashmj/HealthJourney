'use client';

import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BedDouble } from 'lucide-react';

const chartData = [
  { stage: 'Deep', hours: 1.5, fill: "var(--color-deep)" },
  { stage: 'Light', hours: 4.5, fill: "var(--color-light)" },
  { stage: 'REM', hours: 2.0, fill: "var(--color-rem)" },
  { stage: 'Awake', hours: 0.5, fill: "var(--color-awake)" },
];

const chartConfig = {
  hours: {
    label: 'Hours',
  },
  deep: {
    label: 'Deep',
    color: 'hsl(var(--chart-1))',
  },
  light: {
    label: 'Light',
    color: 'hsl(var(--chart-2))',
  },
  rem: {
    label: 'REM',
    color: 'hsl(var(--chart-3))',
  },
  awake: {
    label: 'Awake',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export default function SleepTracking() {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
            <CardTitle className="font-headline text-xl">Sleep Quality</CardTitle>
            <BedDouble className="h-5 w-5 text-muted-foreground" />
        </div>
        <CardDescription>Total Sleep: 8h 30m | Score: 88</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="w-full h-[150px]">
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
            <XAxis type="number" dataKey="hours" hide />
            <YAxis
              type="category"
              dataKey="stage"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={60}
              className="text-xs fill-muted-foreground"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
            <Bar dataKey="hours" radius={5}>
                {chartData.map((entry) => (
                    <div key={entry.stage} />
                ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
