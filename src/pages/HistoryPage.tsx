import { useState } from 'react';
import HistoryChart from '../components/History/HistoryChart';
import historyData from '../data/history.json';
import styles from './HistoryPage.module.css';

interface HistoryData {
  date: string;
  avgSpeed: number;
  maxSpeed: number;
  totalEnergy: number;
  avgPower: number;
  distance: number;
}

export default function HistoryPage() {
  const data = historyData as HistoryData[];
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  if (!data) {
    return <div className={styles.container}>Nessun dato disponibile</div>;
  }

  const filteredData = data.filter(item => {
    if (startDate && item.date < startDate) return false;
    if (endDate && item.date > endDate) return false;
    return true;
  });

  // Calcola date min e max disponibili
  const minDate = data.length > 0 ? data[0].date : '';
  const maxDate = data.length > 0 ? data[data.length - 1].date : '';

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Dati Storici</h2>
      
      <div className={styles.infoBar}>
        <div className={styles.infoItem}>
          <strong>Periodo disponibile:</strong> {minDate} - {maxDate}
        </div>
        <div className={styles.infoItem}>
          <strong>Totale giorni:</strong> {data.length}
        </div>
        <div className={styles.infoItem}>
          <strong>Giorni selezionati:</strong> {filteredData.length}
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="startDate">Data Inizio:</label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            min={minDate}
            max={maxDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={styles.dateInput}
          />
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="endDate">Data Fine:</label>
          <input
            id="endDate"
            type="date"
            value={endDate}
            min={startDate || minDate}
            max={maxDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={styles.dateInput}
          />
        </div>
        <button 
          onClick={() => {
            setStartDate('');
            setEndDate('');
          }}
          className={styles.resetButton}
        >
          Reset
        </button>
      </div>

      {filteredData.length > 0 ? (
        <HistoryChart data={filteredData} />
      ) : (
        <div className={styles.noData}>Nessun dato disponibile per il periodo selezionato</div>
      )}
    </div>
  );
}

