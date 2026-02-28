import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Ticket, 
  Trophy, 
  Clock, 
  CreditCard, 
  QrCode, 
  RefreshCw,
  ChevronRight,
  Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // <--- ВАЖНО: Берем юзера отсюда
import { useData } from '../context/DataContext'; // <--- А данные отсюда

export default function UserDashboard() {
  const [activeSection, setActiveSection] = useState<'tickets' | 'history' | 'loyalty' | 'refunds'>('tickets');
  
  // Получаем ЖИВОГО пользователя (у которого обновляются баллы)
  const { user } = useAuth(); 
  const { bookings, requestRefund } = useData();

  if (!user) return null;

  const myBookings = bookings.filter(b => b.userId === user.id);
  const activeBookings = myBookings.filter(b => b.status === 'active' || b.status === 'refund_pending');
  const pastBookings = myBookings.filter(b => b.status === 'used');
  const refundedBookings = myBookings.filter(b => b.status === 'refunded');

  const handleRefund = (bookingId: string) => {
    requestRefund(bookingId);
    alert('Заявка на возврат отправлена! Ожидайте подтверждения.');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Хедер кабинета */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-between items-end"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-[#E50914] bg-clip-text text-transparent">
              {user.name}
            </h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
          
          {/* Мини-баланс в шапке для удобства */}
          <div className="bg-[#E50914]/10 border border-[#E50914]/30 px-4 py-2 rounded-lg text-[#E50914] font-bold flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            {user.loyaltyPoints} Б
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Навигация слева */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <nav className="space-y-2 sticky top-24">
              <button
                onClick={() => setActiveSection('tickets')}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                  activeSection === 'tickets'
                    ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'bg-white/5 border border-[#E50914]/20 hover:border-[#E50914]'
                }`}
              >
                <span className="flex items-center gap-3"><Ticket className="w-5 h-5" /> Активные билеты</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setActiveSection('history')}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                  activeSection === 'history'
                    ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'bg-white/5 border border-[#E50914]/20 hover:border-[#E50914]'
                }`}
              >
                <span className="flex items-center gap-3"><Clock className="w-5 h-5" /> История</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setActiveSection('loyalty')}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                  activeSection === 'loyalty'
                    ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'bg-white/5 border border-[#E50914]/20 hover:border-[#E50914]'
                }`}
              >
                <span className="flex items-center gap-3"><Trophy className="w-5 h-5" /> Бонусы</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setActiveSection('refunds')}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                  activeSection === 'refunds'
                    ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'bg-white/5 border border-[#E50914]/20 hover:border-[#E50914]'
                }`}
              >
                <span className="flex items-center gap-3"><RefreshCw className="w-5 h-5" /> Возвраты</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </nav>
          </motion.aside>

          {/* Основной контент */}
          <div className="lg:col-span-3">
            
            {/* 1. Активные билеты */}
            {activeSection === 'tickets' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold">Активные билеты</h2>
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="relative overflow-hidden rounded-lg border border-[#E50914]/30 bg-white/5 backdrop-blur-sm p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <h3 className="text-xl font-bold mb-2 text-[#E50914]">{booking.movieTitle}</h3>
                        <div className="space-y-2 text-gray-300">
                          <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> {booking.date} в {booking.time}</p>
                          <p className="flex items-center gap-2"><Ticket className="w-4 h-4" /> Места: {booking.seats.join(', ')}</p>
                        </div>
                        {booking.status === 'refund_pending' ? (
                          <span className="mt-4 inline-block px-4 py-2 border border-yellow-500/50 text-yellow-500 rounded-lg bg-yellow-500/10">
                            Заявка на возврат рассматривается
                          </span>
                        ) : (
                          <button onClick={() => handleRefund(booking.id)} className="mt-4 px-4 py-2 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10">
                            Оформить возврат
                          </button>
                        )}
                      </div>
                      <div className="flex flex-col items-center justify-center">
                        <div className="p-4 bg-white rounded-lg"><QrCode className="w-24 h-24 text-black" /></div>
                        <p className="mt-2 text-xs text-gray-400">{booking.qrCode}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {activeBookings.length === 0 && <p className="text-gray-400 py-10 text-center">Нет активных билетов</p>}
              </motion.div>
            )}

            {/* 2. История */}
            {activeSection === 'history' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold">История просмотров</h2>
                {pastBookings.map((booking) => (
                  <div key={booking.id} className="p-6 rounded-lg border border-[#E50914]/20 bg-white/5 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold">{booking.movieTitle}</h3>
                      <p className="text-sm text-gray-400">{booking.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">Просмотрено</span>
                  </div>
                ))}
                {pastBookings.length === 0 && <p className="text-gray-400 py-10 text-center">История пуста</p>}
              </motion.div>
            )}

            {/* 3. Бонусы (ТУТ ОТОБРАЖАЮТСЯ БАЛЛЫ) */}
            {activeSection === 'loyalty' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold">Программа лояльности</h2>
                
                {/* Карточка */}
                <div className="relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-[#E50914] to-purple-600 shadow-[0_0_30px_rgba(229,9,20,0.3)]">
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-white/80 text-sm mb-1">Vkino БОНУС</p>
                        <h3 className="text-2xl font-bold text-white">{user.name}</h3>
                      </div>
                      <Trophy className="w-12 h-12 text-yellow-300" />
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-white/80 text-sm mb-2">Ваш баланс</p>
                      {/* ВОТ ТУТ ЦИФРА БАЛЛОВ */}
                      <p className="text-6xl font-bold text-white tracking-tight">{user.loyaltyPoints}</p>
                    </div>
                    
                    <div className="flex gap-4 text-sm text-white/80 border-t border-white/20 pt-4">
                      <div><p>Статус</p><p className="font-semibold text-yellow-300">Gold</p></div>
                      <div><p>Кэшбек</p><p className="font-semibold">10%</p></div>
                    </div>
                  </div>
                  {/* Декор */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/20 rounded-full blur-2xl -ml-10 -mb-10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20">
                    <CreditCard className="w-8 h-8 text-[#E50914] mb-3" />
                    <h4 className="font-semibold mb-2">Копите</h4>
                    <p className="text-sm text-gray-400">10% с каждого билета возвращаются баллами</p>
                  </div>
                  <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20">
                    <Trophy className="w-8 h-8 text-yellow-500 mb-3" />
                    <h4 className="font-semibold mb-2">Тратьте</h4>
                    <p className="text-sm text-gray-400">1 балл = 1 рубль. Оплачивайте до 100% покупки.</p>
                  </div>
                  <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20">
                    <Star className="w-8 h-8 text-purple-500 mb-3" />
                    <h4 className="font-semibold mb-2">VIP Статус</h4>
                    <p className="text-sm text-gray-400">Доступ к закрытым премьерам</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. Возвраты */}
            {activeSection === 'refunds' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold">Статус возвратов</h2>
                {refundedBookings.map((booking) => (
                  <div key={booking.id} className="p-6 rounded-lg border border-[#E50914]/20 bg-white/5 backdrop-blur-sm flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold mb-2">{booking.movieTitle}</h3>
                      <div className="space-y-1 text-sm text-gray-400">
                        <p>{booking.date} в {booking.time}</p>
                        <p>Места: {booking.seats.join(', ')}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm flex items-center gap-2">
                      <RefreshCw className="w-4 h-4" /> Возвращено
                    </span>
                  </div>
                ))}
                {refundedBookings.length === 0 && <p className="text-gray-400 py-10 text-center">Нет возвращенных билетов</p>}
              </motion.div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}