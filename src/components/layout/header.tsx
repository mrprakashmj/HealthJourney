import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Leaf } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-10">
      <div className="flex items-center gap-2">
        <Leaf className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-2xl font-bold text-foreground">
          HealthJourney
        </h1>
      </div>
      <div className="ml-auto">
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/user/40/40" data-ai-hint="person face" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
