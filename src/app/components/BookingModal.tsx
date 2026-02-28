import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  movie: any;
}

const SEATS_PER_ROW = 8;
const ROW_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function BookingModal({ isOpen, onClose, movie }: Props) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const { addBooking } = useData();
  const { user, addPoints } = useAuth(); // <--- Берем функцию addPoints
  const navigate = useNavigate();

  // Генерация мест
  const toggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handlePayment = () => {
    if (!user) {
      alert('Пожалуйста, войдите в систему, чтобы купить билет');
      navigate('/login');
      return;
    }

    // 1. Считаем сумму и баллы
    const totalPrice = selectedSeats.length * movie.price;
    const pointsEarned = Math.floor(totalPrice * 0.1); // 10% от суммы

    const newBooking = {
      id: `book-${Date.now()}`,
      movieId: movie.id,
      userId: user.id,
      movieTitle: movie.title,
      date: 'Сегодня', // В реальности тут выбор даты
      time: '20:00',
      seats: selectedSeats,
      qrCode: `QR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      status: 'active' as const
    };

    // 2. Добавляем билет и начисляем баллы
    addBooking(newBooking);
    addPoints(pointsEarned); // <--- НАЧИСЛЕНИЕ

    alert(`Билеты куплены на сумму ${totalPrice} ₽!\nВам начислено ${pointsEarned} бонусов.`);
    onClose();
    navigate('/user-dashboard');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.9 }} animate={{ scale: 1 }}
          className="bg-[#18181B] border border-[#E50914]/20 w-full max-w-2xl rounded-2xl overflow-hidden relative"
        >
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">Выбор мест</h2>
              <p className="text-[#E50914]">{movie.title}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white">
              <X />
            </button>
          </div>

          <div className="p-8">
            {/* Экран */}
            <div className="w-full h-2 bg-white/20 mb-12 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] relative">
              <div className="absolute -top-6 w-full text-center text-xs text-gray-500 uppercase tracking-widest">ЭКРАН</div>
            </div>

            {/* Сетка мест */}
            <div className="grid gap-3 justify-center mb-8">
              {ROW_LETTERS.map((row) => (
                <div key={row} className="flex gap-3 items-center">
                  <span className="text-gray-500 w-4">{row}</span>
                  {Array.from({ length: SEATS_PER_ROW }).map((_, i) => {
                    const seatId = `${row}${i + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        className={`w-8 h-8 rounded-t-lg transition-all text-xs flex items-center justify-center
                          ${isSelected 
                            ? 'bg-[#E50914] text-white shadow-[0_0_10px_#E50914]' 
                            : 'bg-white/10 hover:bg-white/30 text-gray-400'
                          }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Легенда */}
            <div className="flex justify-center gap-6 text-sm text-gray-400 mb-8">
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-white/10"/> Свободно</div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-[#E50914]"/> Выбрано</div>
            </div>

            {/* Итого */}
            <div className="flex justify-between items-center pt-6 border-t border-white/10">
              <div>
                <p className="text-gray-400">Выбрано мест: {selectedSeats.length}</p>
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-bold text-white">{selectedSeats.length * movie.price} ₽</p>
                  {selectedSeats.length > 0 && (
                    <span className="text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded">
                      +{Math.floor(selectedSeats.length * movie.price * 0.1)} бонусов
                    </span>
                  )}
                </div>
              </div>
              <button 
                onClick={handlePayment}
                disabled={selectedSeats.length === 0}
                className="px-8 py-3 bg-[#E50914] text-white font-bold rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Оплатить
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}