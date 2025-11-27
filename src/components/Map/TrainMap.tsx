import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import styles from './TrainMap.module.css';

// Fix per gli icon di Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Icon personalizzato per il treno
const trainIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Icon per punto di partenza (verde)
const startIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Icon per punto di destinazione (rosso)
const endIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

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

interface TrainMapProps {
  gpsData: GPSData;
}

// Componente per auto-fit dei bounds
function MapBounds({ route }: { route: LatLngExpression[] }) {
  const map = useMap();
  const hasFitted = useRef(false);

  useEffect(() => {
    if (route.length > 0 && !hasFitted.current) {
      const bounds = L.latLngBounds(route);
      map.fitBounds(bounds, { padding: [50, 50] });
      hasFitted.current = true;
    }
  }, [map, route]);

  return null;
}

// Componente per aggiornare la posizione del marker del treno
function TrainMarker({ position }: { position: LatLngExpression }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [map, position]);

  return null;
}

export default function TrainMap({ gpsData }: TrainMapProps) {
  const routeCoordinates: LatLngExpression[] = gpsData.route.map(point => [point.lat, point.lng]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPosition, setCurrentPosition] = useState<LatLngExpression>([
    gpsData.route[0].lat,
    gpsData.route[0].lng
  ]);

  const startPoint: LatLngExpression = [gpsData.startPoint.lat, gpsData.startPoint.lng];
  const endPoint: LatLngExpression = [gpsData.endPoint.lat, gpsData.endPoint.lng];
  const centerPosition: LatLngExpression = routeCoordinates.length > 0 
    ? routeCoordinates[Math.floor(routeCoordinates.length / 2)]
    : startPoint;

  // Calcola la percentuale di completamento
  const progress = routeCoordinates.length > 0 
    ? Math.round((currentIndex / (routeCoordinates.length - 1)) * 100)
    : 0;

  // Animazione automatica in tempo reale - parte subito quando si carica la pagina
  useEffect(() => {
    // Inizia da un punto casuale lungo il percorso per simulare un treno già in movimento
    const randomStartIndex = Math.floor(Math.random() * (routeCoordinates.length * 0.7));
    setCurrentIndex(randomStartIndex);
    setCurrentPosition(routeCoordinates[randomStartIndex]);

    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const next = prev + 1;
        if (next >= routeCoordinates.length) {
          // Quando arriva alla fine, ricomincia dall'inizio per simulazione continua
          setCurrentPosition(routeCoordinates[0]);
          return 0;
        }
        setCurrentPosition(routeCoordinates[next]);
        return next;
      });
    }, 800); // Aggiorna ogni 800ms per movimento più fluido

    return () => clearInterval(interval);
  }, [routeCoordinates]);

  return (
    <div className={styles.mapContainer}>
      <h2 className={styles.title}>Mappa GPS - Tracciamento Treno</h2>
      
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <strong>Partenza:</strong> {gpsData.startPoint.name}
        </div>
        <div className={styles.infoItem}>
          <strong>Destinazione:</strong> {gpsData.endPoint.name}
        </div>
        <div className={styles.infoItem}>
          <strong>Progresso:</strong> {progress}%
        </div>
        <div className={styles.infoItem}>
          <strong>Posizione:</strong> {Array.isArray(currentPosition) ? `${currentPosition[0].toFixed(4)}, ${currentPosition[1].toFixed(4)}` : 'N/A'}
        </div>
      </div>

      <div className={styles.status}>
        <div className={styles.statusItem}>
          <span className={styles.statusDot}></span>
          <strong>In Movimento</strong>
        </div>
        <div className={styles.statusItem}>
          <strong>Velocità simulata:</strong> ~150 km/h
        </div>
      </div>

      <div className={styles.progressBar}>
        <div 
          className={styles.progressFill} 
          style={{ width: `${progress}%` }}
        />
      </div>

      <MapContainer
        center={centerPosition}
        zoom={10}
        style={{ height: '600px', width: '100%' }}
        className={styles.map}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapBounds route={routeCoordinates} />
        <TrainMarker position={currentPosition} />
        
        {/* Percorso completo */}
        <Polyline
          positions={routeCoordinates}
          color="#1e3c72"
          weight={4}
          opacity={0.5}
        />
        
        {/* Percorso già percorso */}
        {currentIndex > 0 && (
          <Polyline
            positions={routeCoordinates.slice(0, currentIndex + 1)}
            color="#2a5298"
            weight={5}
            opacity={0.8}
          />
        )}

        {/* Marker punto di partenza */}
        <Marker position={startPoint} icon={startIcon}>
          <Popup>
            <div className={styles.popupContent}>
              <strong>🟢 Partenza</strong>
              <hr />
              <div><strong>{gpsData.startPoint.name}</strong></div>
              <div>Lat: {gpsData.startPoint.lat.toFixed(6)}</div>
              <div>Lng: {gpsData.startPoint.lng.toFixed(6)}</div>
            </div>
          </Popup>
        </Marker>

        {/* Marker punto di destinazione */}
        <Marker position={endPoint} icon={endIcon}>
          <Popup>
            <div className={styles.popupContent}>
              <strong>🔴 Destinazione</strong>
              <hr />
              <div><strong>{gpsData.endPoint.name}</strong></div>
              <div>Lat: {gpsData.endPoint.lat.toFixed(6)}</div>
              <div>Lng: {gpsData.endPoint.lng.toFixed(6)}</div>
            </div>
          </Popup>
        </Marker>

        {/* Marker treno */}
        <Marker position={currentPosition} icon={trainIcon}>
          <Popup>
            <div className={styles.popupContent}>
              <strong>🚄 Treno in Movimento</strong>
              <hr />
              <div><strong>Progresso:</strong> {progress}%</div>
              <div><strong>Punto:</strong> {currentIndex + 1} / {routeCoordinates.length}</div>
              <div><strong>Latitudine:</strong> {Array.isArray(currentPosition) ? currentPosition[0].toFixed(6) : 'N/A'}</div>
              <div><strong>Longitudine:</strong> {Array.isArray(currentPosition) ? currentPosition[1].toFixed(6) : 'N/A'}</div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
