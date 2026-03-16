'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Briefcase, Mail, Lock, User, ArrowRight, ShieldCheck, UserCircle } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'job-seeker',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Finely tuned simulation for user creation
    setTimeout(() => {
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        userType: formData.userType,
        profile: {
          skills: [],
          resume: '',
          location: '',
          phone: ''
        }
      };

      // Store user in localStorage
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      // Smart redirect
      router.push(formData.userType === 'employer' ? '/dashboard' : '/jobs');
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-md">
        
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-4">
            <Briefcase className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create Account</h1>
          <p className="text-slate-500 mt-2 text-sm text-balance">Join JobHub and find your next big opportunity</p>
        </div>

        {/* Signup Form Card */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* User Type Toggle */}
            <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setFormData({...formData, userType: 'job-seeker'})}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${formData.userType === 'job-seeker' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
              >
                Job Seeker
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, userType: 'employer'})}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${formData.userType === 'employer' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
              >
                Employer
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Full Name</label>
              <div className="relative">
                <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  required
                  type="email"
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
            >
              {loading ? 'Creating account...' : 'Get Started'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t text-center">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">
              Already have an account? <span className="text-blue-600 font-bold">Sign In</span>
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8 flex items-center justify-center gap-1">
          <ShieldCheck size={14} /> 100% Secure Signup
        </p>
      </div>
    </div>
  );
}