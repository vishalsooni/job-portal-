'use client';

import { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Filter, Search, MapPin, Briefcase, DollarSign } from 'lucide-react';

// --- Mock Data (Keeping it inline to ensure it works) ---
const MOCK_JOBS = [
  { id: '1', title: 'Senior React Developer', company: 'TechCorp', location: 'Remote', salary: { min: 120000, max: 180000 }, jobType: 'Full-time', experienceLevel: 'Senior', category: 'Engineering', description: 'Build scalable UI components with React.' },
  { id: '2', title: 'UI Designer', company: 'DesignStudio', location: 'Delhi', salary: { min: 80000, max: 120000 }, jobType: 'Full-time', experienceLevel: 'Mid-level', category: 'Design', description: 'Create beautiful user experiences.' },
  { id: '3', title: 'Backend Engineer', company: 'CloudScale', location: 'Remote', salary: { min: 100000, max: 150000 }, jobType: 'Contract', experienceLevel: 'Senior', category: 'Engineering', description: 'Work on Node.js microservices.' }
];

function JobsContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    salaryMin: 30000,
    jobTypes: [] as string[],
    experienceLevels: [] as string[],
  });

  const allJobTypes = Array.from(new Set(MOCK_JOBS.map(j => j.jobType)));
  const allLevels = Array.from(new Set(MOCK_JOBS.map(j => j.experienceLevel)));

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchesSearch = !searchQuery || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = filters.jobTypes.length === 0 || filters.jobTypes.includes(job.jobType);
      const matchesLevel = filters.experienceLevels.length === 0 || filters.experienceLevels.includes(job.experienceLevel);
      const matchesSalary = job.salary.min >= filters.salaryMin;

      return matchesSearch && matchesType && matchesLevel && matchesSalary;
    });
  }, [searchQuery, filters]);

  const toggleFilter = (list: string[], item: string) => 
    list.includes(item) ? list.filter(i => i !== item) : [...list, item];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Job Opportunities</h1>
            <p className="text-slate-500 mt-1">Found {filteredJobs.length} matches for your career</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Search title or company..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-white p-6' : 'hidden'} lg:block lg:relative lg:bg-transparent lg:p-0`}>
            <div className="bg-white p-6 rounded-2xl border shadow-sm sticky top-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold flex items-center gap-2"><Filter size={18}/> Filters</h2>
                <button onClick={() => setShowFilters(false)} className="lg:hidden text-slate-400">✕</button>
              </div>

              {/* Salary Filter */}
              <div className="mb-8">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Min Salary: ${filters.salaryMin.toLocaleString()}</label>
                <input 
                  type="range" min="0" max="200000" step="10000"
                  className="w-full mt-4 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  value={filters.salaryMin}
                  onChange={(e) => setFilters({...filters, salaryMin: parseInt(e.target.value)})}
                />
              </div>

              {/* Job Type Filter */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Job Type</h3>
                <div className="space-y-3">
                  {allJobTypes.map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        checked={filters.jobTypes.includes(type)}
                        onChange={() => setFilters({...filters, jobTypes: toggleFilter(filters.jobTypes, type)})}
                      />
                      <span className="text-sm text-slate-600 group-hover:text-blue-600 transition">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Experience Level</h3>
                <div className="space-y-3">
                  {allLevels.map(level => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        checked={filters.experienceLevels.includes(level)}
                        onChange={() => setFilters({...filters, experienceLevels: toggleFilter(filters.experienceLevels, level)})}
                      />
                      <span className="text-sm text-slate-600 group-hover:text-blue-600 transition">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => {setFilters({salaryMin: 30000, jobTypes: [], experienceLevels: []}); setSearchQuery('');}}
                className="w-full py-2 text-sm font-medium text-slate-400 hover:text-red-500 transition"
              >
                Reset All
              </button>
            </div>
          </aside>

          {/* Job Listings Area */}
          <div className="lg:col-span-3">
            <button 
              onClick={() => setShowFilters(true)}
              className="lg:hidden w-full mb-4 flex items-center justify-center gap-2 bg-white p-3 rounded-xl border font-bold"
            >
              <Filter size={18}/> Refine Search
            </button>

            {filteredJobs.length > 0 ? (
              <div className="grid gap-4">
                {filteredJobs.map(job => (
                  <Link key={job.id} href={`/jobs/${job.id}`}>
                    <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold group-hover:text-blue-600 transition">{job.title}</h3>
                          <p className="text-slate-500 font-medium">{job.company}</p>
                        </div>
                        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">{job.jobType}</span>
                      </div>
                      
                      <p className="text-slate-600 text-sm mb-6 line-clamp-2">{job.description}</p>
                      
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t">
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1 text-xs font-bold text-slate-400"><MapPin size={14}/> {job.location}</span>
                          <span className="flex items-center gap-1 text-xs font-bold text-slate-400"><Briefcase size={14}/> {job.experienceLevel}</span>
                          <span className="flex items-center gap-1 text-xs font-bold text-green-600"><DollarSign size={14}/> {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}</span>
                        </div>
                        <div className="text-blue-600 font-bold text-sm flex items-center gap-1">
                          View Details <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white p-20 rounded-2xl border text-center">
                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-slate-300" />
                </div>
                <h3 className="text-xl font-bold">No jobs match your search</h3>
                <p className="text-slate-500 mt-2">Try changing your filters or keywords.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Wrapper to handle Suspense for useSearchParams
export default function JobsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading Jobs...</div>}>
      <JobsContent />
    </Suspense>
  );
}