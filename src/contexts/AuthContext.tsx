import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type UserType = 'user' | 'technician' | null;

interface AuthContextType {
  userType: UserType;
  login: (type: 'user' | 'technician', username: string) => void;
  logout: () => void;
  username: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userType, setUserType] = useState<UserType>(null);
  const [username, setUsername] = useState<string | null>(null);

  const login = (type: 'user' | 'technician', username: string) => {
    setUserType(type);
    setUsername(username);
  };

  const logout = () => {
    setUserType(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ userType, login, logout, username }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

