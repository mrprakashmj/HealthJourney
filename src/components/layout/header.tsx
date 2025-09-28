'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Leaf, LogOut } from 'lucide-react';
import Link from 'next/link';
import { doc } from 'firebase/firestore';

type UserProfile = {
    firstName?: string;
    photoURL?: string;
};

export default function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);

  const { data: userProfile } = useDoc<UserProfile>(userDocRef);

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
    }
  };
  
  const getInitials = () => {
    if (userProfile?.firstName) {
      return userProfile.firstName.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return '';
  }

  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-10">
      <Link href="/" className="flex items-center gap-2">
        <Leaf className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-2xl font-bold text-foreground">
          HealthJourney
        </h1>
      </Link>
      <div className="ml-auto flex items-center gap-4">
        {isUserLoading ? (
            <div className="h-10 w-24 animate-pulse rounded-md bg-muted" />
        ) : user ? (
          <>
            <Avatar>
              <AvatarImage src={userProfile?.photoURL ?? "https://images.unsplash.com/photo-1676195470090-7c90bf539b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwcm9maWxlJTIwaWNvbnxlbnwwfHx8fDE3NTkwNjg0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080"} data-ai-hint="person face" />
              <AvatarFallback>{getInitials()}</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Sign Out</span>
            </Button>
          </>
        ) : (
          <>
            <Button asChild variant="ghost">
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
                <Link href="/signup">Sign Up</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
