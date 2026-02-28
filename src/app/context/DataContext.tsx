import { createContext, useContext, useState, ReactNode } from 'react';
import { bookings as initialBookings, movies as initialMovies, Booking, Movie } from '../mockData';

interface DataContextType {
  movies: Movie[];
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  requestRefund: (bookingId: string) => void;
  processRefund: (bookingId: string, approved: boolean) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [movies] = useState<Movie[]>(initialMovies);

  // Добавить билет (Покупка)
  const addBooking = (newBooking: Booking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  // Пользователь просит возврат
  const requestRefund = (bookingId: string) => {
    setBookings((prev) => 
      prev.map(b => b.id === bookingId ? { ...b, status: 'refund_pending' as any } : b)
    );
  };

  // Админ одобряет/отклоняет
  const processRefund = (bookingId: string, approved: boolean) => {
    setBookings((prev) => 
      prev.map(b => {
        if (b.id !== bookingId) return b;
        return { ...b, status: approved ? 'refunded' : 'active' };
      })
    );
  };

  return (
    <DataContext.Provider value={{ movies, bookings, addBooking, requestRefund, processRefund }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};