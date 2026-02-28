import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, Film, MessageSquare, DollarSign, Users, TrendingUp, Plus, Edit2, Trash2, Check, X, Search, RefreshCw, Save
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { salesData, reviews as initialReviews } from '../mockData';
import { useData } from '../context/DataContext';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'movies' | 'reviews' | 'refunds'>('overview');
  const { movies, bookings, processRefund } = useData();
  
  const [reviews, setReviews] = useState(initialReviews);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState<number>(0);

  const totalRevenue = salesData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalTickets = salesData.reduce((acc, curr) => acc + curr.tickets, 0);
  const avgRating = movies.reduce((acc, curr) => acc + curr.rating, 0) / movies.length;
  
  const refundRequests = bookings.filter(b => b.status === 'refund_pending');

  const handleDeleteMovie = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить этот релиз?')) {
      alert(`Фильм ${id} удален (Имитация)`);
    }
  };

  const startEditingPrice = (id: string, currentPrice: number) => {
    setEditingPriceId(id);
    setNewPrice(currentPrice);
  };

  const savePrice = () => {
    alert(`Новая цена ${newPrice} ₽ установлена!`);
    setEditingPriceId(null);
  };

  const toggleReviewStatus = (id: string, approved: boolean) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, approved } : r));
  };

  const handleDeleteReview = (id: string) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Хедер */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#E50914] to-[#FF1744] bg-clip-text text-transparent">
              Панель Администратора
            </h1>
            <p className="text-gray-400">Управление киноимперией (Buff Cat Mode)</p>
          </div>
        </motion.div>

        {/* Табы */}
        <div className="flex gap-4 mb-8 border-b border-[#E50914]/20 overflow-x-auto">
          {[
            { id: 'overview', icon: BarChart3, label: 'Статистика' },
            { id: 'movies', icon: Film, label: 'Фильмы и Цены' },
            { id: 'reviews', icon: MessageSquare, label: 'Отзывы' },
            { id: 'refunds', icon: RefreshCw, label: 'Возвраты', count: refundRequests.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all relative whitespace-nowrap ${
                activeTab === tab.id ? 'text-[#E50914]' : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-[#E50914] text-white text-xs px-2 py-0.5 rounded-full ml-1">
                  {tab.count}
                </span>
              )}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.8)]" />}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {/* Вкладка: СТАТИСТИКА */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-[#E50914]/20 rounded-lg"><DollarSign className="w-6 h-6 text-[#E50914]" /></div>
                    <span className="flex items-center gap-1 text-green-400 text-sm font-medium"><TrendingUp className="w-4 h-4" /> +12.5%</span>
                  </div>
                  <p className="text-gray-400 text-sm">Выручка</p>
                  <h3 className="text-3xl font-bold">{formatCurrency(totalRevenue)}</h3>
                </div>
                <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-purple-500/20 rounded-lg"><Users className="w-6 h-6 text-purple-500" /></div>
                  </div>
                  <p className="text-gray-400 text-sm">Продажи билетов</p>
                  <h3 className="text-3xl font-bold">{totalTickets.toLocaleString()}</h3>
                </div>
              </div>

              {/* ГРАФИКИ */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20 backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-6 text-[#E50914]">Динамика Выручки</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#888" />
                      <YAxis stroke="#888" tickFormatter={(v) => `${v/1000}k`} />
                      <Tooltip contentStyle={{ backgroundColor: '#09090B', border: '1px solid #E50914' }} />
                      <Line type="monotone" dataKey="revenue" stroke="#E50914" strokeWidth={3} dot={{ fill: '#E50914', r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="p-6 rounded-lg bg-white/5 border border-[#E50914]/20 backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-6 text-[#E50914]">Продажи билетов (шт)</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip contentStyle={{ backgroundColor: '#09090B', border: '1px solid #E50914' }} />
                      <Bar dataKey="tickets" fill="#E50914" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {/* Вкладка: ФИЛЬМЫ */}
          {activeTab === 'movies' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-6 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="Поиск релизов..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white/5 border border-[#E50914]/30 rounded-lg text-white outline-none" />
              </div>

              <div className="bg-white/5 border border-[#E50914]/20 rounded-lg overflow-hidden backdrop-blur-sm">
                <table className="w-full text-left">
                  <thead className="bg-white/5 border-b border-[#E50914]/20">
                    <tr>
                      <th className="p-4 font-semibold text-gray-400">Название</th>
                      <th className="p-4 font-semibold text-gray-400">Жанр</th>
                      <th className="p-4 font-semibold text-gray-400">Цена билета</th>
                      <th className="p-4 font-semibold text-gray-400 text-right">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {movies.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase())).map((movie) => (
                      <tr key={movie.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4"><span className="font-semibold">{movie.title}</span></td>
                        <td className="p-4 text-gray-300">{movie.genre}</td>
                        <td className="p-4 font-medium">
                          {editingPriceId === movie.id ? (
                            <div className="flex items-center gap-2">
                              <input type="number" value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} className="w-20 bg-black/50 border border-[#E50914] rounded px-2 py-1 text-white" />
                              <button onClick={savePrice} className="text-green-400"><Save className="w-4 h-4"/></button>
                              <button onClick={() => setEditingPriceId(null)} className="text-red-400"><X className="w-4 h-4"/></button>
                            </div>
                          ) : (
                            <span>{movie.price} ₽</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => startEditingPrice(movie.id, movie.price)} className="p-2 hover:bg-white/10 rounded-lg text-blue-400"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteMovie(movie.id)} className="p-2 hover:bg-red-500/20 rounded-lg text-red-400"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Вкладка: ОТЗЫВЫ */}
          {activeTab === 'reviews' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4">
              {reviews.map((review) => {
                const movie = movies.find(m => m.id === review.movieId);
                return (
                  <div key={review.id} className={`p-6 rounded-lg border backdrop-blur-sm ${review.approved ? 'bg-white/5 border-[#E50914]/20' : 'bg-[#E50914]/5 border-[#E50914]/50'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{review.userName}</h4>
                        <span className="text-gray-400 text-sm">о фильме {movie?.title}</span>
                        <p className="text-gray-300 mt-2">{review.comment}</p>
                      </div>
                      <div className="flex gap-2">
                        {!review.approved ? (
                          <button onClick={() => toggleReviewStatus(review.id, true)} className="p-2 bg-green-500/20 text-green-400 rounded-lg"><Check className="w-5 h-5" /></button>
                        ) : (
                          <button onClick={() => toggleReviewStatus(review.id, false)} className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg"><X className="w-5 h-5" /></button>
                        )}
                        <button onClick={() => handleDeleteReview(review.id)} className="p-2 bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* Вкладка: ВОЗВРАТЫ */}
          {activeTab === 'refunds' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {refundRequests.map(booking => (
                <div key={booking.id} className="p-6 bg-white/5 border border-yellow-500/30 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{booking.movieTitle}</h3>
                    <p className="text-gray-400">Места: {booking.seats.join(', ')} • {booking.date}</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => processRefund(booking.id, true)} className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg"><Check className="w-4 h-4 inline" /> Подтвердить</button>
                    <button onClick={() => processRefund(booking.id, false)} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg"><X className="w-4 h-4 inline" /> Отклонить</button>
                  </div>
                </div>
              ))}
              {refundRequests.length === 0 && <p className="text-gray-400">Нет новых заявок.</p>}
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}