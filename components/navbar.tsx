'use client';

import Link from 'next/link';
import { Briefcase, LogIn, UserPlus, LayoutDashboard, User } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Local storage se user check karna
    const checkUser = () => {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };

    checkUser();
    // Storage change hone par update karein (for multi-tab sync)
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  return (
    <nav className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo - Updated Gradient Class */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Briefcase className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">
            JobHub
          </span>
        </Link>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link 
                href={user.userType === 'employer' ? '/dashboard' : '/jobs'} 
                className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition px-3"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <Link 
                href="/profile" 
                className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-200 transition border border-slate-200"
              >
                <User size={16} className="text-blue-600" />
                <span className="hidden sm:inline">Hi, {user.name.split(' ')[0]}</span>
              </Link>
            </div>
          ) : (
            <>
              <Link 
                href="/login" 
                className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-blue-600 transition px-4 py-2"
              >
                <LogIn size={18} />
                <span className="hidden sm:inline">Login</span>
              </Link>
              <Link 
                href="/signup" 
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
              >
                <UserPlus size={18} />
                <span>Join Now</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}