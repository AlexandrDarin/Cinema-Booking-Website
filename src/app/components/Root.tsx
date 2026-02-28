import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { Film, User, Crown, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Root() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#09090B]/80 border-b border-[#E50914]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Film className="w-8 h-8 text-[#E50914]" />
                <div className="absolute inset-0 blur-xl bg-[#E50914] opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#E50914] to-[#FF1744] bg-clip-text text-transparent">
                Vkino
              </span>
            </Link>

            <div className="flex items-center gap-4">
              {!user ? (
                <Link to="/login" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E50914] hover:bg-red-600 transition-all">
                  <LogIn className="w-5 h-5" />
                  Войти
                </Link>
              ) : (
                <>
                  <span className="text-sm text-gray-300 hidden md:block">
                    Привет, <span className="text-[#E50914] font-bold">{user.name}</span>
                  </span>

                  {user.role === 'user' && (
                    <Link
                      to="/user-dashboard"
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        location.pathname === '/user-dashboard'
                          ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                          : 'hover:bg-[#E50914]/20 border border-[#E50914]/30'
                      }`}
                    >
                      <User className="w-5 h-5" />
                      <span>Кабинет</span>
                    </Link>
                  )}

                  {user.role === 'admin' && (
                    <Link
                      to="/admin-dashboard"
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        location.pathname === '/admin-dashboard'
                          ? 'bg-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                          : 'hover:bg-[#E50914]/20 border border-[#E50914]/30'
                      }`}
                    >
                      <Crown className="w-5 h-5" />
                      <span>Админка</span>
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-600/20 border border-red-600/30 transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-[#E50914]/20 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-sm text-gray-500">
            © 2026 Vkino. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}