import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Film } from 'lucide-react';

export default function Login() {
  const[isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const[password, setPassword] = useState('');
  const [name, setName] = useState('');
  const[error, setError] = useState(''); // Для вывода ошибок
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (login(email, password)) {
        navigate('/'); 
      } else {
        setError('Неверный Email или пароль!');
      }
    } else {
      if (register(name, email, password)) {
        navigate('/');
      } else {
        setError('Пользователь с таким Email уже существует!');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090B]">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/5 border border-[#E50914]/20 backdrop-blur-xl">
        <div className="text-center mb-8">
          <Film className="w-12 h-12 text-[#E50914] mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white">{isLogin ? 'Вход в Vkino' : 'Регистрация'}</h2>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Ваше имя"
              required
              className="w-full p-3 rounded bg-white/10 text-white border border-gray-600 focus:border-[#E50914] outline-none"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email (напр. user@vkino.ru)"
            required
            className="w-full p-3 rounded bg-white/10 text-white border border-gray-600 focus:border-[#E50914] outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Пароль"
            required
            className="w-full p-3 rounded bg-white/10 text-white border border-gray-600 focus:border-[#E50914] outline-none"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button className="w-full py-3 bg-[#E50914] text-white font-bold rounded hover:bg-red-600 transition">
            {isLogin ? 'Войти' : 'Создать аккаунт'}
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <p className="text-gray-400 text-sm">
            {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(''); }} 
              className="ml-2 text-[#E50914] hover:underline"
            >
              {isLogin ? 'Зарегистрироваться' : 'Войти'}
            </button>
          </p>
          {isLogin && (
            <p className="text-xs text-gray-500 mt-4">
              Тест Админа: admin@vkino.ru / admin<br/>
              Тест Юзера: user@vkino.ru / user
            </p>
          )}
        </div>
      </div>
    </div>
  );
}