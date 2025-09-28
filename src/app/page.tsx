'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

import Header from '@/components/layout/header';
import DataMetrics from '@/components/dashboard/data-metrics';
import ActivityTracking from '@/components/dashboard/activity-tracking';
import SleepTracking from '@/components/dashboard/sleep-tracking';
import StressManagement from '@/components/dashboard/stress-management';
import DeviceIntegration from '@/components/dashboard/device-integration';
import PersonalizedInsights from '@/components/ai/personalized-insights';
import { useEffect } from 'react';
import CalorieTracking from '@/components/dashboard/calorie-tracking';


export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background text-foreground">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Header />
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
        <section aria-labelledby="metrics-heading">
            <h2 id="metrics-heading" className="sr-only">Key Metrics</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <DataMetrics />
            </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <section aria-labelledby="insights-heading">
                    <h2 id="insights-heading" className="sr-only">Personalized Insights</h2>
                    <PersonalizedInsights />
                </section>
                <section aria-labelledby="calorie-tracking-heading">
                  <h2 id="calorie-tracking-heading" className="sr-only">Calorie Tracking</h2>
                  <CalorieTracking />
                </section>
            </div>

            <div className="space-y-6">
                <section aria-labelledby="sleep-heading">
                    <h2 id="sleep-heading" className="sr-only">Sleep Tracking</h2>
                    <SleepTracking />
                </section>
                <section aria-labelledby="stress-heading">
                    <h2 id="stress-heading" className="sr-only">Stress Management</h2>
                    <StressManagement />
                </section>
                <section aria-labelledby="activity-heading">
                    <h2 id="activity-heading" className="sr-only">Activity Tracking</h2>
                    <ActivityTracking />
                </section>
                 <section aria-labelledby="devices-heading">
                    <h2 id="devices-heading" className="sr-only">Device Integration</h2>
                    <DeviceIntegration />
                </section>
            </div>
        </div>
      </main>
    </div>
  );
}
