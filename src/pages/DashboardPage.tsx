import { Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/UI/Header';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const { userType, username, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (userType !== 'technician') {
      navigate('/login');
    }
  }, [userType, navigate]);

  if (userType !== 'technician') {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <span>Benvenuto, <strong>{username}</strong> (Tecnico)</span>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}


