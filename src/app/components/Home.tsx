import { useState, useEffect } from 'react';
import { Search, Play, Star, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { movies } from '../mockData';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Все');
  const [activeTab, setActiveTab] = useState<'now-showing' | 'all'>('now-showing');

  const featuredMovies = movies.filter(m => m.nowShowing).slice(0, 3);
  const genres = ['Все', 'Боевик', 'Фантастика', 'Ужасы', 'Мелодрама', 'Комедия', 'Триллер'];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'Все' || movie.genre === selectedGenre;
    const matchesTab = activeTab === 'all' || (activeTab === 'now-showing' && movie.nowShowing);
    return matchesSearch && matchesGenre && matchesTab;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {featuredMovies.map((movie, index) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: activeSlide === index ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
            style={{ pointerEvents: activeSlide === index ? 'auto' : 'none' }}
          >
            <div className="absolute inset-0">
              <img
                src={movie.backdrop}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-transparent to-transparent" />
            </div>

            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: activeSlide === index ? 1 : 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="max-w-2xl"
              >
                <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-[#E50914] bg-clip-text text-transparent">
                  {movie.title}
                </h1>
                <p className="text-xl text-gray-300 mb-6 line-clamp-3">
                  {movie.description}
                </p>
                <div className="flex items-center gap-6 mb-8 text-gray-400">
                  <span className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    {movie.rating}/10
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {movie.duration} мин
                  </span>
                  <span className="px-3 py-1 bg-[#E50914]/20 border border-[#E50914] rounded-full text-[#E50914]">
                    {movie.genre}
                  </span>
                </div>
                <div className="flex gap-4">
                  <Link
                    to={`/movie/${movie.id}`}
                    className="group relative px-8 py-4 bg-[#E50914] rounded-lg font-semibold overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E50914] to-[#FF1744] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 blur-xl bg-[#E50914] opacity-50 group-hover:opacity-100 transition-opacity" />
                    <span className="relative flex items-center gap-2">
                      <Play className="w-5 h-5 fill-white" />
                      Купить билет
                    </span>
                  </Link>
                  <button className="px-8 py-4 border border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all backdrop-blur-sm">
                    Трейлер
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {featuredMovies.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-1 rounded-full transition-all ${
                activeSlide === index
                  ? 'w-8 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.8)]'
                  : 'w-6 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Search and Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск фильмов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-[#E50914]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#E50914] focus:shadow-[0_0_20px_rgba(229,9,20,0.3)] transition-all backdrop-blur-sm"
            />
          </div>

          {/* Genre Pills */}
          <div className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedGenre === genre
                    ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.5)] text-white'
                    : 'bg-white/5 border border-[#E50914]/30 text-gray-300 hover:border-[#E50914] hover:text-white'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-[#E50914]/20">
            <button
              onClick={() => setActiveTab('now-showing')}
              className={`px-6 py-3 font-semibold transition-all relative ${
                activeTab === 'now-showing'
                  ? 'text-[#E50914]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Сейчас в кино
              {activeTab === 'now-showing' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.8)]" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-3 font-semibold transition-all relative ${
                activeTab === 'all'
                  ? 'text-[#E50914]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Все фильмы
              {activeTab === 'all' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.8)]" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Movie Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMovies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/movie/${movie.id}`}
                className="group block relative overflow-hidden rounded-lg"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 border-2 border-[#E50914] opacity-0 group-hover:opacity-100 transition-opacity rounded-lg shadow-[0_0_30px_rgba(229,9,20,0.6)]" />
                </div>

                <div className="mt-4">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-[#E50914] transition-colors">
                    {movie.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {movie.rating}
                    </span>
                    <span>{movie.genre}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-400 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {movie.releaseDate}
                    </span>
                    <span className="text-[#E50914] font-semibold">
                      {movie.price} ₽
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-xl">Фильмы не найдены</p>
          </div>
        )}
      </section>
    </div>
  );
}