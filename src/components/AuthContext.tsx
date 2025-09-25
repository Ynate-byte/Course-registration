import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin' | 'company';
  avatar?: string;
  department?: string;
  company?: string;
  studentId?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, { password: string; user: User }> = {
  'student@edu.vn': {
    password: 'student123',
    user: {
      id: '1',
      name: 'Nguyễn Văn A',
      email: 'student@edu.vn',
      role: 'student',
      studentId: '20210001',
      avatar: ''
    }
  },
  'teacher@edu.vn': {
    password: 'teacher123',
    user: {
      id: '2',
      name: 'TS. Nguyễn Văn An',
      email: 'teacher@edu.vn',
      role: 'teacher',
      department: 'Khoa Công nghệ Thông tin',
      avatar: ''
    }
  },
  'admin@edu.vn': {
    password: 'admin123',
    user: {
      id: '3',
      name: 'Quản trị viên',
      email: 'admin@edu.vn',
      role: 'admin',
      department: 'Phòng Đào tạo',
      avatar: ''
    }
  },
  'company@tech.com': {
    password: 'company123',
    user: {
      id: '4',
      name: 'Đại diện ABC Tech',
      email: 'company@tech.com',
      role: 'company',
      company: 'ABC Technology Solutions',
      avatar: ''
    }
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = mockUsers[email];
    if (mockUser && mockUser.password === password) {
      setUser(mockUser.user);
      localStorage.setItem('user', JSON.stringify(mockUser.user));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Check for existing user session on mount
  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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