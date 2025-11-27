import TrainMap from '../components/Map/TrainMap';
import gpsData from '../data/gps.json';
import styles from './MapPage.module.css';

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
  currentPosition: {
    lat: number;
    lng: number;
  };
  route: Array<{
    lat: number;
    lng: number;
  }>;
}

export default function MapPage() {
  const data = gpsData as GPSData;

  if (!data) {
    return <div className={styles.container}>Nessun dato GPS disponibile</div>;
  }

  return (
    <div className={styles.container}>
      <TrainMap gpsData={data} />
    </div>
  );
}

