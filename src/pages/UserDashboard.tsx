import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import gpsData from '../data/gps.json';
import styles from './UserDashboard.module.css';

interface GPSData {
  startPoint: {
    lat: number;
    lng: number;
    name: string;
  };
  endPoint: {
    lat: number;
    lng: number;
    name: string;
  };
  route: Array<{
    lat: number;
    lng: number;
  }>;
}

export default function UserDashboard() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();
  const [trainId, setTrainId] = useState('');
  const [searchError, setSearchError] = useState('');
  const [trainInfo, setTrainInfo] = useState<{
    id: string;
    route: string;
    position: { lat: number; lng: number };
    progress: number;
  } | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');

    if (!trainId.trim()) {
      setSearchError('Inserisci un ID treno o percorso');
      return;
    }

    // Simula ricerca treno (in produzione sarebbe una chiamata API)
    const mockTrainId = trainId.toLowerCase();
    
    // Simula diversi treni disponibili
    if (mockTrainId === 'milano-torino' || mockTrainId === 'mt001' || mockTrainId === '1') {
      const data = gpsData as GPSData;
      const currentIndex = Math.floor(data.route.length * 0.6); // Simula treno a 60% del percorso
      const currentPos = data.route[currentIndex];
      
      setTrainInfo({
        id: 'MT-001',
        route: `${data.startPoint.name} → ${data.endPoint.name}`,
        position: currentPos,
        progress: 60
      });
    } else if (mockTrainId === 'roma-napoli' || mockTrainId === 'rn002' || mockTrainId === '2') {
      setTrainInfo({
        id: 'RN-002',
        route: 'Roma Termini → Napoli Centrale',
        position: { lat: 41.9028, lng: 12.4964 },
        progress: 25
      });
    } else if (mockTrainId === 'firenze-bologna' || mockTrainId === 'fb003' || mockTrainId === '3') {
      setTrainInfo({
        id: 'FB-003',
        route: 'Firenze Santa Maria Novella → Bologna Centrale',
        position: { lat: 43.7696, lng: 11.2558 },
        progress: 45
      });
    } else {
      setSearchError('Treno non trovato. Prova con: milano-torino, roma-napoli, firenze-bologna');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Train Dashboard - Utente</h1>
          <div className={styles.userInfo}>
            <span>Benvenuto, <strong>{username}</strong></span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.searchSection}>
          <h2>Cerca Treno</h2>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                value={trainId}
                onChange={(e) => {
                  setTrainId(e.target.value);
                  setSearchError('');
                }}
                placeholder="Inserisci ID treno o percorso (es: milano-torino, MT-001)"
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchButton}>
                Cerca
              </button>
            </div>
            {searchError && <div className={styles.error}>{searchError}</div>}
          </form>

          <div className={styles.help}>
            <p><strong>Esempi di ricerca:</strong></p>
            <ul>
              <li>milano-torino o MT-001 o 1</li>
              <li>roma-napoli o RN-002 o 2</li>
              <li>firenze-bologna o FB-003 o 3</li>
            </ul>
          </div>
        </div>

        {trainInfo && (
          <div className={styles.trainInfo}>
            <h2>Informazioni Treno</h2>
            <div className={styles.infoCard}>
              <div className={styles.infoRow}>
                <strong>ID Treno:</strong>
                <span>{trainInfo.id}</span>
              </div>
              <div className={styles.infoRow}>
                <strong>Percorso:</strong>
                <span>{trainInfo.route}</span>
              </div>
              <div className={styles.infoRow}>
                <strong>Posizione Attuale:</strong>
                <span>
                  {trainInfo.position.lat.toFixed(6)}, {trainInfo.position.lng.toFixed(6)}
                </span>
              </div>
              <div className={styles.infoRow}>
                <strong>Progresso:</strong>
                <span>{trainInfo.progress}%</span>
              </div>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${trainInfo.progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


