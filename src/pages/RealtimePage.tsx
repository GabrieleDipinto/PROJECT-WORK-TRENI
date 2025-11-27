import { useState, useEffect } from 'react';
import { generateRealtimeData } from '../utils/generateRealtimeData';
import type { RealtimeData } from '../utils/generateRealtimeData';
import StatCard from '../components/UI/StatCard';
import RealtimeChart from '../components/Realtime/RealtimeChart';
import initialRealtimeData from '../data/realtime.json';
import styles from './RealtimePage.module.css';

export default function RealtimePage() {
  const [realtimeData, setRealtimeData] = useState<RealtimeData[]>(initialRealtimeData as RealtimeData[]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateRealtimeData();
      setRealtimeData(prev => {
        const updated = [...prev, newData];
        return updated.slice(-50);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentData = realtimeData[realtimeData.length - 1] || {
    speed: 0,
    power: 0,
    energy: 0,
    mass: 0,
    powerType: ''
  };

  return (
    <div className={styles.container}>
      <div className={styles.statsGrid}>
        <StatCard 
          title="Velocità" 
          value={currentData.speed} 
          unit="km/h"
          icon="🚄"
        />
        <StatCard 
          title="Potenza" 
          value={currentData.power} 
          unit="kW"
          icon="⚡"
        />
        <StatCard 
          title="Energia" 
          value={currentData.energy} 
          unit="kWh"
          icon="🔋"
        />
        <StatCard 
          title="Massa" 
          value={currentData.mass} 
          unit="t"
          icon="📦"
        />
        <StatCard 
          title="Alimentazione" 
          value={currentData.powerType || 'N/A'}
          icon="🔌"
        />
      </div>
      {realtimeData.length > 0 && <RealtimeChart data={realtimeData} />}
    </div>
  );
}

