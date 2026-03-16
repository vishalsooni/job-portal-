'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  AlertCircle, 
  CheckCircle, 
  X, 
  Plus, 
  Briefcase, 
  MapPin, 
  DollarSign, 
  FileText,
  ChevronDown
} from 'lucide-react';

export default function PostJobPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [requirements, setRequirements] = useState<string[]>(['']);

  const categories = ["Engineering", "Design", "Marketing", "Sales", "Customer Support", "Finance"];

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    salary_min: '',
    salary_max: '',
    jobType: 'Full-time',
    experienceLevel: 'Mid',
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const currentUser = JSON.parse(storedUser);
    if (currentUser.userType !== 'employer') {
      router.push('/');
      return;
    }
    setUser(currentUser);
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRequirementChange = (idx: number, value: string) => {
    const newRequirements = [...requirements];
    newRequirements[idx] = value;
    setRequirements(newRequirements);
  };

  const addRequirement = () => setRequirements([...requirements, '']);
  const removeRequirement = (idx: number) => setRequirements(requirements.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.title || !formData.description || !formData.category || !formData.location || !formData.salary_min || !formData.salary_max) {
        throw new Error('Please fill in all required fields');
      }

      const filledRequirements = requirements.filter(r => r.trim());
      if (filledRequirements.length === 0) throw new Error('Please add at least one requirement');

      // Saving to LocalStorage to maintain consistency across your pages
      const existingJobs = JSON.parse(localStorage.getItem('postedJobs') || '[]');
      const newJob = {
        ...formData,
        id: Date.now().toString(),
        requirements: filledRequirements,
        postedBy: user.id,
        company: user.name || 'Your Company',
        postedAt: new Date().toISOString(),
        salary: { min: parseInt(formData.salary_min), max: parseInt(formData.salary_max) }
      };

      localStorage.setItem('postedJobs', JSON.stringify([...existingJobs, newJob]));

      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to post job');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center font-bold">Checking authorization...</div>;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans text-slate-900">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Post a New Job</h1>
          <p className="text-slate-500">Reach thousands of talented professionals in minutes.</p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-6 flex items-center gap-3 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl animate-in fade-in slide-in-from-top-2">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 flex items-center gap-3 p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl animate-in fade-in slide-in-from-top-2">
            <CheckCircle size={20} />
            <p className="text-sm font-medium">Job posted successfully! Redirecting to dashboard...</p>
          </div>
        )}

        {/* Main Form Card */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            
            {/* Section 1: Basic Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Briefcase size={20} />
                <h2 className="font-bold text-lg">Job Details</h2>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Job Title *</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Senior Product Designer"
                  className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Description *</label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Tell us about the role, culture, and goals..."
                  className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Category *</label>
                  <div className="relative">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full appearance-none px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition cursor-pointer"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Location *</label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Remote or London, UK"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Compensation & Type */}
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <DollarSign size={20} />
                <h2 className="font-bold text-lg">Compensation & Logistics</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Min Salary ($)</label>
                  <input
                    name="salary_min"
                    type="number"
                    value={formData.salary_min}
                    onChange={handleInputChange}
                    placeholder="50000"
                    className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Max Salary ($)</label>
                  <input
                    name="salary_max"
                    type="number"
                    value={formData.salary_max}
                    onChange={handleInputChange}
                    placeholder="120000"
                    className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Job Type</label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Experience</label>
                  <select
                    name="experienceLevel"
                    value={formData.experienceLevel}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                  >
                    <option value="Entry">Entry Level</option>
                    <option value="Mid">Mid Level</option>
                    <option value="Senior">Senior Level</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Requirements */}
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-blue-600">
                  <FileText size={20} />
                  <h2 className="font-bold text-lg">Requirements</h2>
                </div>
                <button
                  type="button"
                  onClick={addRequirement}
                  className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition flex items-center gap-1"
                >
                  <Plus size={14} /> Add New
                </button>
              </div>

              <div className="space-y-3">
                {requirements.map((req, idx) => (
                  <div key={idx} className="flex gap-2 animate-in zoom-in-95 duration-200">
                    <input
                      value={req}
                      onChange={(e) => handleRequirementChange(idx, e.target.value)}
                      placeholder={`Requirement #${idx + 1}`}
                      className="flex-1 px-4 py-2.5 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
                    />
                    {requirements.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRequirement(idx)}
                        className="p-2 text-slate-400 hover:text-red-500 transition"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Actions */}
            <div className="pt-10 flex flex-col md:flex-row gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Publish Job Listing'}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="px-8 py-4 rounded-2xl font-bold border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}