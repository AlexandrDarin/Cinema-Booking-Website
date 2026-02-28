import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { 
  Star, Clock, Calendar, Play, ArrowLeft, Users, MessageSquare, Send
} from 'lucide-react';
import { useData } from '../context/DataContext';
import BookingModal from './BookingModal'; // ИМПОРТ МОДАЛКИ

export default function MovieDetails() {
  const { id } = useParams();
  const { movies } = useData();
  const movie = movies.find(m => m.id === id);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [isBookingOpen, setIsBookingOpen] = useState(false); // СОСТОЯНИЕ МОДАЛКИ

  if (!movie) return <div>Фильм не найден</div>;

  return (
    <div className="min-h-screen">
      <div className="relative h-[500px] overflow-hidden">
        <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-transparent" />
        <div className="absolute top-8 left-8">
          <Link to="/" className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20">
            <ArrowLeft className="w-5 h-5" /> На главную
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1">
            <img src={movie.poster} alt={movie.title} className="w-full rounded-lg shadow-2xl" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#E50914] bg-clip-text text-transparent">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 mb-6 text-gray-300">
              <span className="flex items-center gap-2"><Star className="w-6 h-6 text-yellow-500" />{movie.rating}/10</span>
              <span className="flex items-center gap-2"><Clock className="w-5 h-5" />{movie.duration} мин</span>
              <span className="px-4 py-2 bg-[#E50914]/20 border border-[#E50914] rounded-full text-[#E50914]">{movie.genre}</span>
            </div>

            <p className="text-gray-300 text-lg mb-8">{movie.description}</p>

            <div className="p-6 rounded-lg bg-gradient-to-br from-[#E50914]/20 to-purple-600/20 border border-[#E50914]/30 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Цена билета</p>
                  <p className="text-4xl font-bold text-[#E50914]">{movie.price} ₽</p>
                </div>
                {/* КНОПКА ОТКРЫТИЯ ПОКУПКИ */}
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="px-8 py-4 bg-[#E50914] rounded-lg font-semibold hover:bg-red-600 transition-all flex items-center gap-2"
                >
                  <Play className="w-5 h-5 fill-white" />
                  Купить билет
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* МОДАЛЬНОЕ ОКНО */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        movie={movie} 
      />
    </div>
  );
}