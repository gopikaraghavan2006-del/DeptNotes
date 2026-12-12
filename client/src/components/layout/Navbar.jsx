import { useNavigate } from 'react-router-dom';
import { LogOut, Menu, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Avatar from '../ui/Avatar';

export default function Navbar({ onOpenMobileMenu }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-subtle bg-surface/80 backdrop-blur-xl">
      <div className="h-1 w-full brand-gradient" />
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="rounded-xl border border-subtle bg-surface p-2 text-secondary transition hover:bg-raised hover:text-primary lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span className="text-xs font-medium text-secondary">
              Encrypted Academic Document Sharing
            </span>
          </div>
          <span className="font-display text-sm font-bold text-primary sm:hidden">
            DeptNotes
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-surface text-secondary transition duration-150 hover:bg-raised hover:text-primary"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#F59E0B]" /> : <Moon className="h-4 w-4 text-[#6366F1]" />}
          </button>

          {user && (
            <div className="flex items-center gap-3 pl-1">
              <Avatar name={user.name} size="sm" />
              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold leading-tight text-primary">
                  {user.name}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span
                    className="inline-flex items-center rounded-full px-2 py-0 text-[10px] font-bold text-white"
                    style={{ backgroundColor: user.department?.accentColor || '#6366F1' }}
                  >
                    {user.department?.code}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-secondary">
                    {user.role.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-surface px-3 py-2 text-xs font-semibold text-primary transition duration-150 hover:bg-raised active:scale-[0.98]"
              >
                <LogOut className="h-4 w-4 text-secondary" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
