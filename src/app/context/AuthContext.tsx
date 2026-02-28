import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../mockData';

// Расширяем тип пользователя, чтобы хранить пароль
interface StoredUser extends User {
  password?: string;
}

// Базовые пользователи (Админ и Тестовый юзер)
const defaultUsers: StoredUser[] = [
  { id: 'admin', name: 'Администратор', email: 'admin@vkino.ru', password: 'admin', role: 'admin', loyaltyPoints: 0 },
  { id: 'user1', name: 'Алексей Иванов', email: 'user@vkino.ru', password: 'user', role: 'user', loyaltyPoints: 1250 }
];

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
  addPoints: (amount: number) => void; // <--- НОВАЯ ФУНКЦИЯ
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Загружаем всех зарегистрированных пользователей из памяти
  const [users, setUsers] = useState<StoredUser[]>(() => {
    const saved = localStorage.getItem('vkino_users');
    return saved ? JSON.parse(saved) : defaultUsers;
  });

  // Загружаем текущую сессию
  const [user, setUser] = useState<User | null>(() => {
    const savedSession = localStorage.getItem('vkino_session');
    return savedSession ? JSON.parse(savedSession) : null;
  });

  // Сохраняем базу пользователей при обновлении
  useEffect(() => {
    localStorage.setItem('vkino_users', JSON.stringify(users));
  }, [users]);

  // Сохраняем текущего пользователя (чтобы не выкидывало при обновлении страницы)
  useEffect(() => {
    if (user) localStorage.setItem('vkino_session', JSON.stringify(user));
    else localStorage.removeItem('vkino_session');
  }, [user]);

  // ЛОГИКА ВХОДА (Проверка пароля)
  const login = (email: string, pass: string) => {
    const foundUser = users.find(u => u.email === email && u.password === pass);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false; // Пароль или email неверный
  };

  // ЛОГИКА РЕГИСТРАЦИИ
  const register = (name: string, email: string, pass: string) => {
    // Проверяем, нет ли уже такого email
    if (users.find(u => u.email === email)) {
      return false; // Email занят
    }
    
    const newUser: StoredUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      password: pass,
      role: 'user',
      loyaltyPoints: 0 // У новых юзеров 0 баллов
    };
    
    setUsers([...users, newUser]); // Сохраняем в базу
    setUser(newUser); // Сразу логиним
    return true;
  };

  // --- ЛОГИКА НАЧИСЛЕНИЯ БАЛЛОВ ---
  const addPoints = (amount: number) => {
    if (!user) return;

    // 1. Обновляем текущую сессию (чтобы сразу отобразилось в шапке)
    const updatedUser = { ...user, loyaltyPoints: user.loyaltyPoints + amount };
    setUser(updatedUser);

    // 2. Обновляем "Базу данных" (чтобы сохранилось навсегда)
    const updatedUsersList = users.map(u => 
      u.email === user.email ? { ...u, loyaltyPoints: u.loyaltyPoints + amount } : u
    );
    setUsers(updatedUsersList);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, addPoints }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};