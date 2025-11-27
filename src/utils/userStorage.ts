// Sistema mock di storage utenti (in produzione sarebbe un database)

export interface User {
  username: string;
  password: string;
  type: 'user' | 'technician';
}

// Codici tecnici predefiniti (in produzione verrebbero dal database)
const TECHNICIAN_CODES: string[] = [
  'TECH2024',
  'ADMIN2024',
  'SUPER2024',
  'TEC001',
  'TEC002'
];

// Funzione per ottenere utenti registrati dal localStorage
export function getRegisteredUsers(): User[] {
  const stored = localStorage.getItem('registeredUsers');
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}

// Funzione per salvare utenti registrati nel localStorage
export function saveRegisteredUsers(users: User[]): void {
  localStorage.setItem('registeredUsers', JSON.stringify(users));
}

// Funzione per registrare un nuovo utente
export function registerUser(username: string, password: string): { success: boolean; error?: string } {
  const users = getRegisteredUsers();
  
  // Verifica se l'utente esiste già
  if (users.some(u => u.username === username)) {
    return { success: false, error: 'Username già esistente' };
  }

  // Verifica se è un codice tecnico (non possono registrarsi)
  if (TECHNICIAN_CODES.includes(username.toUpperCase())) {
    return { success: false, error: 'Codice riservato per tecnici' };
  }

  // Aggiungi nuovo utente
  const newUser: User = {
    username,
    password,
    type: 'user'
  };

  users.push(newUser);
  saveRegisteredUsers(users);
  
  return { success: true };
}

// Funzione per autenticare un tecnico tramite codice
export function authenticateTechnician(code: string): { success: boolean; error?: string } {
  if (!code.trim()) {
    return { success: false, error: 'Inserisci un codice' };
  }

  const codeUpper = code.toUpperCase();
  if (TECHNICIAN_CODES.includes(codeUpper)) {
    return { success: true };
  }

  return { success: false, error: 'Codice tecnico non valido' };
}

// Funzione per autenticare un utente
export function authenticateUser(username: string, password: string): { success: boolean; user?: User; error?: string } {
  // Controlla utenti registrati
  const users = getRegisteredUsers();
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    return { success: true, user };
  }

  return { success: false, error: 'Username o password non corretti' };
}

// Funzione per verificare se un username esiste
export function usernameExists(username: string): boolean {
  const users = getRegisteredUsers();
  return users.some(u => u.username === username);
}

