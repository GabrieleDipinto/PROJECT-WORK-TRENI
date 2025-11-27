import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './HistoryChart.module.css';

interface HistoryData {
  date: string;
  avgSpeed: number;
  maxSpeed: number;
  totalEnergy: number;
  avgPower: number;
  distance: number;
}

interface HistoryChartProps {
  data: HistoryData[];
}

export default function HistoryChart({ data }: HistoryChartProps) {
  const chartData = data.map(item => ({
    date: new Date(item.date).toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit' }),
    avgSpeed: item.avgSpeed,
    maxSpeed: item.maxSpeed,
    totalEnergy: item.totalEnergy,
    avgPower: item.avgPower,
    distance: item.distance
  }));

  return (
    <div className={styles.chartsContainer}>
      <div className={styles.chartWrapper}>
        <h3 className={styles.chartTitle}>Velocità Media e Massima</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="avgSpeed" stroke="#1e3c72" strokeWidth={2} name="Velocità Media (km/h)" />
            <Line type="monotone" dataKey="maxSpeed" stroke="#2a5298" strokeWidth={2} name="Velocità Massima (km/h)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.chartWrapper}>
        <h3 className={styles.chartTitle}>Energia Totale</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalEnergy" fill="#4a90e2" name="Energia Totale (kWh)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.chartWrapper}>
        <h3 className={styles.chartTitle}>Potenza Media e Distanza</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="avgPower" stroke="#1e3c72" strokeWidth={2} name="Potenza Media (kW)" />
            <Line yAxisId="right" type="monotone" dataKey="distance" stroke="#2a5298" strokeWidth={2} name="Distanza (km)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}


