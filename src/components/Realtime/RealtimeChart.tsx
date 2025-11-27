import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { RealtimeData } from '../../utils/generateRealtimeData';
import styles from './RealtimeChart.module.css';

interface RealtimeChartProps {
  data: RealtimeData[];
}

export default function RealtimeChart({ data }: RealtimeChartProps) {
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString(),
    speed: item.speed,
    power: item.power / 100,
    energy: item.energy
  }));

  return (
    <div className={styles.chartContainer}>
      <h2 className={styles.title}>Monitoraggio Real-time</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line 
            yAxisId="left"
            type="monotone" 
            dataKey="speed" 
            stroke="#1e3c72" 
            strokeWidth={2}
            name="Velocità (km/h)"
            dot={false}
          />
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey="power" 
            stroke="#2a5298" 
            strokeWidth={2}
            name="Potenza (kW/100)"
            dot={false}
          />
          <Line 
            yAxisId="left"
            type="monotone" 
            dataKey="energy" 
            stroke="#4a90e2" 
            strokeWidth={2}
            name="Energia (kWh)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

