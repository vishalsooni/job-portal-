'use client'

import { useState, useEffect } from 'react'
import { 
  ChevronDown, LogOut, Briefcase, FileText, 
  Building2, MapPin, DollarSign, Clock, 
  Users, TrendingUp, Mail, Trash2, Eye, X 
} from 'lucide-react'

// --- Types ---
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  applicants: number;
}

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  applicantEmail: string;
  appliedDate: string;
  status: 'Pending' | 'Reviewed' | 'Accepted' | 'Rejected';
  resume: string;
  skills: string[];
}

// --- Mock Data ---
const MOCK_JOBS: Job[] = [
  { id: '1', title: 'Senior React Developer', company: 'TechCorp', location: 'Remote', salary: '$120k', type: 'Full-time', description: 'React Dev needed', applicants: 12 },
  { id: '2', title: 'UI Designer', company: 'DesignStudio', location: 'Delhi', salary: '$80k', type: 'Full-time', description: 'Designer needed', applicants: 5 }
];

const MOCK_APPS: Application[] = [
  { id: 'app1', jobId: '1', jobTitle: 'Senior React Developer', applicantName: 'John Doe', applicantEmail: 'john@test.com', appliedDate: '2024-03-12', status: 'Pending', resume: 'Experienced dev', skills: ['React', 'TS'] }
];

export default function DashboardPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Initializing data from localStorage or Mock
    const savedJobs = localStorage.getItem('jobs');
    const savedApps = localStorage.getItem('applications');
    
    setJobs(savedJobs ? JSON.parse(savedJobs) : MOCK_JOBS);
    setApplications(savedApps ? JSON.parse(savedApps) : MOCK_APPS);
  }, []);

  const updateStatus = (id: string, newStatus: Application['status']) => {
    const updated = applications.map(app => app.id === id ? { ...app, status: newStatus } : app);
    setApplications(updated);
    localStorage.setItem('applications', JSON.stringify(updated));
    setSelectedApp(null);
  };

  const deleteJob = (id: string) => {
    const updated = jobs.filter(j => j.id !== id);
    setJobs(updated);
    localStorage.setItem('jobs', JSON.stringify(updated));
  };

  const filteredApps = filter === 'All' ? applications : applications.filter(a => a.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b px-6 py-3 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
          <Briefcase /> <span>JobPortal Admin</span>
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 transition"
          >
            <div className="w-7 h-7 bg-blue-500 rounded-full text-white text-xs flex items-center justify-center">A</div>
            <span className="text-sm font-medium">Admin</span>
            <ChevronDown size={16} />
          </button>
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-xl p-1">
              <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Active Jobs', val: jobs.length, icon: <Building2 />, color: 'text-blue-600' },
            { label: 'Total Apps', val: applications.length, icon: <FileText />, color: 'text-green-600' },
            { label: 'Pending', val: applications.filter(a => a.status === 'Pending').length, icon: <Clock />, color: 'text-orange-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.val}</p>
              </div>
              <div className={`${stat.color} opacity-20`}>{stat.icon}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Jobs List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold">Manage Job Postings</h2>
            {jobs.map(job => (
              <div key={job.id} className="bg-white p-5 rounded-xl border hover:shadow-md transition group">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-blue-600">{job.title}</h3>
                    <p className="text-gray-500 text-sm">{job.company} • {job.location}</p>
                  </div>
                  <button onClick={() => deleteJob(job.id)} className="text-gray-400 hover:text-red-500 p-2">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex gap-4 mt-4 text-xs font-medium text-gray-400">
                  <span className="bg-gray-100 px-2 py-1 rounded">{job.type}</span>
                  <span className="flex items-center gap-1"><Users size={14}/> {job.applicants} Applicants</span>
                </div>
              </div>
            ))}
          </div>

          {/* Applications List */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold">Recent Applications</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', 'Pending', 'Accepted', 'Rejected'].map(s => (
                <button 
                  key={s} 
                  onClick={() => setFilter(s)}
                  className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${filter === s ? 'bg-blue-600 text-white' : 'bg-white border text-gray-600'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {filteredApps.map(app => (
                <div 
                  key={app.id} 
                  onClick={() => setSelectedApp(app)}
                  className="bg-white p-4 rounded-xl border border-l-4 border-l-blue-500 cursor-pointer hover:bg-blue-50 transition"
                >
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-sm">{app.applicantName}</p>
                    <Eye size={14} className="text-blue-500" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{app.jobTitle}</p>
                  <span className={`text-[10px] mt-2 inline-block px-2 py-0.5 rounded-full font-bold uppercase ${
                    app.status === 'Accepted' ? 'bg-green-100 text-green-700' : 
                    app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Modal - Fixed & Working */}
      {selectedApp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h2 className="font-bold text-xl">Review Application</h2>
              <button onClick={() => setSelectedApp(null)} className="hover:bg-gray-200 p-1 rounded-full"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs text-gray-400 uppercase font-bold">Applicant</p><p className="font-medium">{selectedApp.applicantName}</p></div>
                <div><p className="text-xs text-gray-400 uppercase font-bold">Email</p><p className="font-medium text-blue-600 underline">{selectedApp.applicantEmail}</p></div>
              </div>
              <div><p className="text-xs text-gray-400 uppercase font-bold">Resume Summary</p><p className="text-sm bg-gray-50 p-3 rounded-lg mt-1">{selectedApp.resume}</p></div>
              
              <div className="pt-4 space-y-3">
                <p className="text-sm font-bold text-center">Change Status</p>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => updateStatus(selectedApp.id, 'Accepted')} className="bg-green-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-green-700 transition">Accept</button>
                  <button onClick={() => updateStatus(selectedApp.id, 'Rejected')} className="bg-red-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition">Reject</button>
                  <button onClick={() => updateStatus(selectedApp.id, 'Reviewed')} className="bg-blue-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition">Reviewed</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}