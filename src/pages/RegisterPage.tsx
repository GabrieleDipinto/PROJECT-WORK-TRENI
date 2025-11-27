import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../utils/userStorage';
import styles from './RegisterPage.module.css';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validazione
    if (!username.trim()) {
      setError('Inserisci un username');
      return;
    }

    if (username.length < 3) {
      setError('Username deve essere di almeno 3 caratteri');
      return;
    }

    if (!password) {
      setError('Inserisci una password');
      return;
    }

    if (password.length < 6) {
      setError('Password deve essere di almeno 6 caratteri');
      return;
    }

    if (password !== confirmPassword) {
      setError('Le password non corrispondono');
      return;
    }

    // Registrazione
    const result = registerUser(username, password);
    
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setError(result.error || 'Errore durante la registrazione');
    }
  };

  return (
    <div className={styles.registerContainer}>
      <div className={styles.registerBox}>
        <h1 className={styles.title}>Registrazione</h1>
        <h2 className={styles.subtitle}>Crea un account utente</h2>
        
        {success ? (
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <p>Registrazione completata con successo!</p>
            <p>Reindirizzamento al login...</p>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className={styles.form}>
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
                  placeholder="Inserisci username (min. 3 caratteri)"
                  className={styles.input}
                  minLength={3}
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
                  placeholder="Inserisci password (min. 6 caratteri)"
                  className={styles.input}
                  minLength={6}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">Conferma Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Conferma password"
                  className={styles.input}
                />
              </div>

              {error && <div className={styles.error}>{error}</div>}

              <button type="submit" className={styles.button}>
                Registrati
              </button>
            </form>

            <div className={styles.loginLink}>
              <p>Hai già un account? <Link to="/login">Accedi</Link></p>
            </div>

            <div className={styles.info}>
              <p><strong>Nota:</strong> La registrazione è disponibile solo per utenti normali.</p>
              <p>Gli account tecnici devono essere creati dall'amministratore.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


