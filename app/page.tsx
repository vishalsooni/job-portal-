'use client';

import Link from 'next/link';
import { Search, MapPin, Briefcase, TrendingUp, Users, Building2, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="relative bg-linear-to-b from-blue-50 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-bounce">
            <TrendingUp size={16} /> #1 Job Portal for Developers
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Find Your Next <span className="text-blue-600">Dream Job</span> <br /> 
            Faster Than Ever.
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect with top companies and explore thousands of opportunities. 
            Your professional journey starts here.
          </p>

          {/* SEARCH BAR UI */}
          <div className="max-w-4xl mx-auto bg-white p-2 rounded-[2rem] shadow-2xl shadow-blue-100 border border-slate-100 flex flex-col md:flex-row items-center gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 w-full">
              <Search className="text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Job title or keywords..." 
                className="w-full py-4 outline-none text-slate-700 font-medium"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-200"></div>
            <div className="flex-1 flex items-center gap-3 px-4 w-full">
              <MapPin className="text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Location..." 
                className="w-full py-4 outline-none text-slate-700 font-medium"
              />
            </div>
            <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold transition shadow-lg shadow-blue-200">
              Search Jobs
            </button>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-900">12k+</h3>
              <p className="text-slate-500 font-medium text-sm">Active Jobs</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900">8k+</h3>
              <p className="text-slate-500 font-medium text-sm">Companies</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900">25k+</h3>
              <p className="text-slate-500 font-medium text-sm">Candidates</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900">5k+</h3>
              <p className="text-slate-500 font-medium text-sm">Placements</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CATEGORIES SECTION --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Popular Categories</h2>
            <p className="text-slate-500 font-medium">Explore jobs by your area of interest</p>
          </div>
          <Link href="/jobs" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Jobs <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Development', icon: <Briefcase />, count: '1,250 Jobs', color: 'bg-blue-50 text-blue-600' },
            { title: 'Design', icon: <Users />, count: '840 Jobs', color: 'bg-purple-50 text-purple-600' },
            { title: 'Marketing', icon: <TrendingUp />, count: '420 Jobs', color: 'bg-orange-50 text-orange-600' },
            { title: 'Management', icon: <Building2 />, count: '310 Jobs', color: 'bg-green-50 text-green-600' },
          ].map((cat, i) => (
            <div key={i} className="p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition cursor-pointer group">
              <div className={`${cat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{cat.title}</h3>
              <p className="text-slate-500 font-medium">{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="relative z-10 md:max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to take the next step in your career?
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              Create an account today and get personalized job recommendations 
              delivered straight to your inbox.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/signup" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                Get Started Now
              </Link>
              <Link href="/login" className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition">
                Sign In
              </Link>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}