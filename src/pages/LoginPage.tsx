import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authenticateUser, authenticateTechnician } from '../utils/userStorage';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [technicianCode, setTechnicianCode] = useState('');
  const [userType, setUserType] = useState<'user' | 'technician'>('user');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (userType === 'technician') {
      // Autenticazione tecnico tramite codice
      const result = authenticateTechnician(technicianCode);
      
      if (!result.success) {
        setError(result.error || 'Codice tecnico non valido');
        return;
      }

      login('technician', `Tecnico-${technicianCode.toUpperCase()}`);
      navigate('/dashboard');
    } else {
      // Autenticazione utente normale
      if (!username.trim()) {
        setError('Inserisci un username');
        return;
      }

      if (!password) {
        setError('Inserisci una password');
        return;
      }

      const result = authenticateUser(username, password);
      
      if (!result.success) {
        setError(result.error || 'Credenziali non valide');
        return;
      }

      login('user', username);
      navigate('/user-dashboard');
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <h1 className={styles.title}>Train Dashboard</h1>
        <h2 className={styles.subtitle}>Accedi al sistema</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="userType">Tipo di utente</label>
            <select
              id="userType"
              value={userType}
              onChange={(e) => {
                setUserType(e.target.value as 'user' | 'technician');
                setError('');
                setUsername('');
                setPassword('');
                setTechnicianCode('');
              }}
              className={styles.select}
            >
              <option value="user">Utente</option>
              <option value="technician">Tecnico</option>
            </select>
          </div>

          {userType === 'technician' ? (
            <div className={styles.formGroup}>
              <label htmlFor="technicianCode">Codice Tecnico</label>
              <input
                id="technicianCode"
                type="text"
                value={technicianCode}
                onChange={(e) => {
                  setTechnicianCode(e.target.value.toUpperCase());
                  setError('');
                }}
                placeholder="Inserisci il codice tecnico"
                className={styles.input}
                style={{ textTransform: 'uppercase' }}
              />
            </div>
          ) : (
            <>
              <div className={styles.formGroup}>
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  placeholder="Inserisci il tuo username"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Inserisci la tua password"
                  className={styles.input}
                />
              </div>
            </>
          )}

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.button}>
            Accedi
          </button>
        </form>

        <div className={styles.registerLink}>
          <p>Non hai un account? <Link to="/register">Registrati</Link></p>
          <p className={styles.note}>Registrazione disponibile solo per utenti</p>
        </div>

        <div className={styles.info}>
          <p><strong>Credenziali di test:</strong></p>
          {userType === 'technician' ? (
            <>
              <p><strong>Codici Tecnici:</strong></p>
              <p>TECH2024, ADMIN2024, SUPER2024</p>
              <p>TEC001, TEC002</p>
            </>
          ) : (
            <>
              <p><strong>Utente:</strong> Registrati per creare un account</p>
              <p>Oppure usa un account già registrato</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

