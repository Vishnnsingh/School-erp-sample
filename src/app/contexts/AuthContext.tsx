import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type UserRole = 'admin' | 'teacher' | 'student' | 'parent' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setUserRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('sch_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('sch_user');
      }
    }
  }, []);

  const login = useCallback(async (email: string, password: string, role: UserRole) => {
    // Mock authentication - replace with actual API call
    const mockUser: User = {
      id: `${role}-${Date.now()}`,
      name: role === 'admin' ? 'Admin User' : 
            role === 'teacher' ? 'Teacher User' : 
            role === 'student' ? 'Student User' : 
            'Parent User',
      email,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };

    setUser(mockUser);
    localStorage.setItem('sch_user', JSON.stringify(mockUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('sch_user');
  }, []);

  const setUserRole = useCallback((role: UserRole) => {
    setUser(currentUser => {
      if (currentUser && role) {
        const updatedUser = { ...currentUser, role };
        localStorage.setItem('sch_user', JSON.stringify(updatedUser));
        return updatedUser;
      } else if (role) {
        // Quick login without credentials
        const mockUser: User = {
          id: `${role}-${Date.now()}`,
          name: role === 'admin' ? 'Admin User' : 
                role === 'teacher' ? 'Teacher User' : 
                role === 'student' ? 'Student User' : 
                'Parent User',
          email: `${role}@sch.edu`,
          role,
        };
        localStorage.setItem('sch_user', JSON.stringify(mockUser));
        return mockUser;
      }
      return currentUser;
    });
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    setUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};