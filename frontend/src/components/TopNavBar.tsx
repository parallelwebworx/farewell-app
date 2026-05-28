import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

interface TopNavBarProps {
  variant?: 'default' | 'minimal' | 'dashboard'
}

export default function TopNavBar({ variant = 'default' }: TopNavBarProps) {
  const { user, logout } = useAuthStore()

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-headline font-bold text-primary no-underline">
          HeartSend
        </Link>

        {variant === 'dashboard' && (
          <>
            <div className="hidden md:flex items-center space-x-8 font-headline text-lg tracking-tight">
              <Link to="/" className="text-primary/60 hover:text-primary transition-all duration-300 no-underline">
                My Cards
              </Link>
              <Link to="/create" className="text-primary border-b-2 border-primary pb-1 transition-all duration-300 no-underline">
                Create New
              </Link>
            </div>
            <div className="flex items-center space-x-4 text-primary">
              <button className="material-symbols-outlined text-2xl hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer">
                notifications
              </button>
              {user && (
                <span className="hidden md:block text-sm font-medium text-primary/70">{user.name}</span>
              )}
              <button
                onClick={logout}
                title="Sign out"
                className="material-symbols-outlined text-2xl hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer"
              >
                logout
              </button>
            </div>
          </>
        )}

        {variant === 'minimal' && <div />}
      </div>
    </nav>
  )
}
