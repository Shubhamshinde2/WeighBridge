import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState, LoginCredentials } from '../types/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });

  // Check for existing session on mount
  useEffect(() => {
    const checkExistingSession = () => {
      const storedUser = localStorage.getItem('weighbridge_user');
      const storedToken = localStorage.getItem('weighbridge_token');
      
      if (storedUser && storedToken) {
        try {
          const user: User = JSON.parse(storedUser);
          setAuthState({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
        } catch (error) {
          // Clear invalid stored data
          localStorage.removeItem('weighbridge_user');
          localStorage.removeItem('weighbridge_token');
        }
      }
    };

    checkExistingSession();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Simulate API call - replace with actual authentication
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock authentication logic - replace with real API call
      if (credentials.username === 'shubham' && credentials.password === 'Shubham@123') {
        const user: User = {
          id: '1',
          username: credentials.username,
          email: 'shubham@weighbridge.com',
          role: 'admin',
          fullName: 'Shubham Shinde',
          department: 'Operations',
          lastLogin: new Date()
        };

        // Store session data
        localStorage.setItem('weighbridge_user', JSON.stringify(user));
        localStorage.setItem('weighbridge_token', 'mock-jwt-token');

        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      } else if (credentials.username === 'admin' && credentials.password === 'admin123') {
        const user: User = {
          id: '1',
          username: credentials.username,
          email: 'admin@weighbridge.com',
          role: 'admin',
          fullName: 'System Administrator',
          department: 'Operations',
          lastLogin: new Date()
        };

        // Store session data
        localStorage.setItem('weighbridge_user', JSON.stringify(user));
        localStorage.setItem('weighbridge_token', 'mock-jwt-token');

        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      } else if (credentials.username === 'operator' && credentials.password === 'op123') {
        const user: User = {
          id: '2',
          username: credentials.username,
          email: 'operator@weighbridge.com',
          role: 'operator',
          fullName: 'John Operator',
          department: 'Weighbridge',
          lastLogin: new Date()
        };

        localStorage.setItem('weighbridge_user', JSON.stringify(user));
        localStorage.setItem('weighbridge_token', 'mock-jwt-token');

        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      } else {
        throw new Error('Invalid username or password');
      }
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed'
      }));
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('weighbridge_user');
    localStorage.removeItem('weighbridge_token');
    
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  };

  const value: AuthContextType = {
    ...authState,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
