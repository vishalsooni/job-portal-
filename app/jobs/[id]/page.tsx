'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  MapPin, Briefcase, DollarSign, Calendar, 
  CheckCircle, ArrowLeft, Users, X 
} from 'lucide-react';

// --- Mock Data (Defining here to prevent import errors) ---
const MOCK_JOBS = [
  { 
    id: '1', title: 'Senior React Developer', company: 'TechCorp', 
    location: 'Remote', salary: { min: 120000 }, jobType: 'Full-time',
    experienceLevel: 'Senior', category: 'Engineering', postedDate: '2024-03-10',
    description: 'Lead our frontend team to build scalable UI components.',
    requirements: ['5+ years React', 'TypeScript', 'Next.js']
  },
  { 
    id: '2', title: 'UI Designer', company: 'DesignStudio', 
    location: 'Delhi', salary: { min: 80000 }, jobType: 'Full-time',
    experienceLevel: 'Mid-level', category: 'Design', postedDate: '2024-03-12',
    description: 'Create beautiful user experiences for mobile and web.',
    requirements: ['Figma', 'Prototyping', 'Adobe Suite']
  }
];

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ resume: '', skills: '' });

  useEffect(() => {
    // 1. Get User from LocalStorage
    const storedUser = localStorage.getItem('currentUser');
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    setUser(currentUser);

    // 2. Find Job
    const foundJob = MOCK_JOBS.find(j => j.id === params.id);
    setJob(foundJob);

    // 3. Check if already applied
    if (foundJob && currentUser) {
      const apps = JSON.parse(localStorage.getItem('applications') || '[]');
      const applied = apps.some((a: any) => a.jobId === foundJob.id && a.applicantEmail === currentUser.email);
      setAlreadyApplied(applied);
    }
  }, [params.id]);

  const handleApply = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!formData.resume.trim()) {
      alert('Please provide your resume content');
      return;
    }

    setIsApplying(true);

    try {
      // Create Application Object
      const newApp = {
        id: `app_${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        applicantName: user.name || 'Anonymous',
        applicantEmail: user.email,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Pending',
        resume: formData.resume,
        skills: formData.skills.split(',').map(s => s.trim())
      };

      // Save to LocalStorage
      const existingApps = JSON.parse(localStorage.getItem('applications') || '[]');
      localStorage.setItem('applications', JSON.stringify([...existingApps, newApp]));

      setShowSuccess(true);
      setAlreadyApplied(true);
      setShowModal(false);
      
      setTimeout(() => setShowSuccess(false), 4000);
    } catch (error) {
      alert('Application failed');
    } finally {
      setIsApplying(false);
    }
  };

  if (!job) return <div className="p-20 text-center">Loading Job Details...</div>;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => router.back()} 
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft size={16} /> Back to Jobs
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Job Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <p className="text-xl text-slate-500 mb-6">{job.company}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">{job.jobType}</span>
                <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold">{job.experienceLevel}</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t text-sm">
                <div><p className="text-slate-400">Location</p><p className="font-bold flex items-center gap-1"><MapPin size={14}/> {job.location}</p></div>
                <div><p className="text-slate-400">Salary</p><p className="font-bold flex items-center gap-1"><DollarSign size={14}/> {job.salary.min.toLocaleString()}+</p></div>
                <div><p className="text-slate-400">Posted</p><p className="font-bold flex items-center gap-1"><Calendar size={14}/> {job.postedDate}</p></div>
                <div><p className="text-slate-400">Applicants</p><p className="font-bold flex items-center gap-1"><Users size={14}/> {job.applications || 0}</p></div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <h2 className="text-xl font-bold mb-4">Description</h2>
              <p className="text-slate-600 leading-relaxed">{job.description}</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm">
              <h2 className="text-xl font-bold mb-4">Requirements</h2>
              <ul className="space-y-3 text-slate-600">
                {job.requirements.map((req: string, i: number) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" /> {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Apply Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border shadow-lg sticky top-8">
              {showSuccess && (
                <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-4 text-sm flex gap-2 border border-green-100">
                  <CheckCircle size={18} /> Application sent successfully!
                </div>
              )}

              {alreadyApplied ? (
                <div className="text-center p-4">
                  <div className="bg-blue-50 text-blue-700 p-3 rounded-xl mb-4 flex items-center justify-center gap-2 font-medium">
                    <CheckCircle size={18} /> Already Applied
                  </div>
                  <p className="text-xs text-slate-400">The employer is reviewing your profile.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 text-center">Interested in this role?</p>
                  <button 
                    onClick={() => user ? setShowModal(true) : router.push('/login')}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                  >
                    Apply Now
                  </button>
                  {!user && <p className="text-[10px] text-center text-slate-400 italic">Login required to apply</p>}
                </div>
              )}

              <div className="mt-8 pt-6 border-t">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">About Company</p>
                <p className="text-sm text-slate-600">A top-tier firm looking for exceptional talent to join their growing team.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind Modal (Replacing Dialog) */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg">Apply for {job.title}</h3>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-slate-200 rounded-full"><X size={20}/></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Resume / Bio</label>
                <textarea 
                  className="w-full border rounded-xl p-3 text-sm h-32 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Tell us about your experience..."
                  value={formData.resume}
                  onChange={(e) => setFormData({...formData, resume: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Top Skills</label>
                <input 
                  className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="React, CSS, Figma..."
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                />
              </div>
              <button 
                onClick={handleApply}
                disabled={isApplying}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:bg-slate-300"
              >
                {isApplying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}