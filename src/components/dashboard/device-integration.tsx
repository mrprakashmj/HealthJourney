'use client'

import { Smartphone, Watch } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const devices = [
    { name: 'Smart Watch X1', icon: Watch, connected: true },
    { name: 'HealthJourney App', icon: Smartphone, connected: true },
    { name: 'Smart Scale Z3', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-muted-foreground"><path d="M7 21h10"/><path d="M12 3v14"/><path d="M3 5h18"/><path d="M5 21a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5Z"/></svg>, connected: false },
]

export default function DeviceIntegration() {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Device Integration</CardTitle>
        <CardDescription>Sync data from your wearables.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {devices.map(device => (
             <div key={device.name} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-secondary rounded-md">
                        <device.icon />
                    </div>
                    <Label htmlFor={`switch-${device.name}`} className="font-medium cursor-pointer">{device.name}</Label>
                </div>
                <Switch id={`switch-${device.name}`} defaultChecked={device.connected} aria-label={`Toggle ${device.name}`} />
             </div>
        ))}
      </CardContent>
    </Card>
  );
}
