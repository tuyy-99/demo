'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

export function Nav() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  const isAdmin = user?.role === 'ADMIN';

  const link = (href: string, label: string, icon?: string) => (
    <Link
      href={href}
      className={`group relative rounded-2xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
        pathname === href
          ? isAdmin
            ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-700 shadow-lg shadow-blue-500/20 dark:text-blue-300'
            : 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-700 shadow-lg shadow-violet-500/20 dark:text-violet-300'
          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-slate-100'
      }`}
    >
      <span className="flex items-center gap-2">
        {icon && <span className="text-lg">{icon}</span>}
        {label}
      </span>
      {pathname === href && (
        <div className={`absolute -bottom-1 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full ${
          isAdmin ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-violet-500 to-purple-500'
        }`} />
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-900/95">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className={`group flex items-center gap-3 text-xl font-bold transition-all duration-300 hover:scale-105 ${
            isAdmin ? 'gradient-text-admin' : 'gradient-text'
          }`}
        >
          <div className={`rounded-2xl p-2 ${
            isAdmin 
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/25' 
              : 'bg-gradient-to-r from-violet-500 to-purple-500 shadow-lg shadow-violet-500/25'
          }`}>
            <span className="text-white">🏫</span>
          </div>
          Campus Resources
        </Link>
        
        <nav className="flex items-center gap-2">
          {link('/', 'Home', '🏠')}
          {link('/resources', 'Resources', '📚')}
          
          {!loading && (
            <>
              {user ? (
                <>
                  {isAdmin ? (
                    link('/admin', 'Admin Dashboard', '⚡')
                  ) : (
                    link('/dashboard', 'Dashboard', '📊')
                  )}
                  {link('/requests', 'Requests', '📋')}
                  
                  <div className="ml-4 flex items-center gap-3">
                    <div className={`rounded-2xl px-4 py-2 ${
                      isAdmin 
                        ? 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 dark:from-blue-900/30 dark:to-cyan-900/30 dark:text-blue-300'
                        : 'bg-gradient-to-r from-violet-100 to-purple-100 text-violet-800 dark:from-violet-900/30 dark:to-purple-900/30 dark:text-violet-300'
                    }`}>
                      <span className="hidden text-sm font-medium sm:inline">
                        {user.name}
                      </span>
                      <span className={`ml-2 text-xs font-semibold ${
                        isAdmin ? 'text-blue-600 dark:text-blue-400' : 'text-violet-600 dark:text-violet-400'
                      }`}>
                        {isAdmin ? 'ADMIN' : 'USER'}
                      </span>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => logout()}
                      className="btn-ghost rounded-2xl px-4 py-2 text-sm hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/login"
                    className="btn-secondary text-sm"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="btn-primary text-sm"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </>
          )}
          <div className="ml-3">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}