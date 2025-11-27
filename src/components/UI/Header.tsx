import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.logo}>Train Dashboard</h1>
        <nav className={styles.nav}>
          <Link 
            to="/dashboard/realtime" 
            className={`${styles.navLink} ${location.pathname.includes('/realtime') ? styles.active : ''}`}
          >
            Realtime Dashboard
          </Link>
          <Link 
            to="/dashboard/history" 
            className={`${styles.navLink} ${location.pathname.includes('/history') ? styles.active : ''}`}
          >
            Historical Data
          </Link>
          <Link 
            to="/dashboard/map" 
            className={`${styles.navLink} ${location.pathname.includes('/map') ? styles.active : ''}`}
          >
            GPS Map
          </Link>
        </nav>
      </div>
    </header>
  );
}

