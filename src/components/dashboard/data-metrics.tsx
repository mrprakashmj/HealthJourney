import { Flame, Footprints, HeartPulse, Zap } from 'lucide-react';
import MetricCard from './metric-card';

export default function DataMetrics() {
  return (
    <>
      <MetricCard
        title="Steps"
        value="12,345"
        unit="Today"
        icon={Footprints}
      />
      <MetricCard
        title="Calories Burned"
        value="582"
        unit="kcal Today"
        icon={Flame}
      />
      <MetricCard
        title="Heart Rate"
        value="72"
        unit="bpm (Resting)"
        icon={HeartPulse}
      />
      <MetricCard
        title="Active Energy"
        value="1.2"
        unit="kWh"
        icon={Zap}
      />
    </>
  );
}
