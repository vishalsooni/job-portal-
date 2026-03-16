'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  AlertCircle, 
  CheckCircle, 
  LogOut, 
  FileText, 
  User, 
  Mail, 
  Briefcase, 
  MapPin, 
  Phone, 
  GraduationCap, 
  Wrench,
  Edit3
} from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    resume: '',
    skills: '',
    education: '',
    experience: '',
    phone: '',
    location: '',
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const currentUser = JSON.parse(storedUser);
    if (currentUser.userType !== 'job-seeker') {
      router.push('/');
      return;
    }

    setUser(currentUser);
    setFormData({
      resume: currentUser.profile?.resume || '',
      skills: currentUser.profile?.skills?.join(', ') || '',
      education: currentUser.profile?.education || '',
      experience: currentUser.profile?.experience || '',
      phone: currentUser.profile?.phone || '',
      location: currentUser.profile?.location || '',
    });
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s);
      
      const updatedUser = {
        ...user,
        profile: {
          ...formData,
          skills: skillsArray
        }
      };

      // Update LocalStorage
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setSuccess(true);
      setIsEditing(false);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('currentUser');
      router.push('/login');
    }
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center font-medium">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">My Profile</h1>
            <p className="text-slate-500 font-medium">Manage your professional identity</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-red-100 text-red-600 rounded-2xl font-bold hover:bg-red-50 transition shadow-sm"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-3 animate-in fade-in">
            <AlertCircle size={20} /> <span className="text-sm font-semibold">{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl flex items-center gap-3 animate-in fade-in">
            <CheckCircle size={20} /> <span className="text-sm font-semibold">Profile updated successfully!</span>
          </div>
        )}

        {/* Top Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <User className="text-blue-600 mb-3" size={24} />
            <h3 className="text-xs font-bold text-slate-400 uppercase">Full Name</h3>
            <p className="text-xl font-bold mt-1">{user.name}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <Mail className="text-blue-600 mb-3" size={24} />
            <h3 className="text-xs font-bold text-slate-400 uppercase">Email</h3>
            <p className="text-lg font-bold mt-1 truncate">{user.email}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <Briefcase className="text-blue-600 mb-3" size={24} />
            <h3 className="text-xs font-bold text-slate-400 uppercase">Role</h3>
            <p className="text-xl font-bold mt-1">Job Seeker</p>
          </div>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-8">
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-100">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <FileText className="text-blue-600" /> Professional Details
              </h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition ${
                  isEditing ? 'bg-slate-100 text-slate-600' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                }`}
              >
                {isEditing ? 'Cancel' : <><Edit3 size={18} /> Edit Profile</>}
              </button>
            </div>

            <div className="space-y-10">
              {/* Contact & Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><Phone size={16} /> Phone Number</label>
                  {isEditing ? (
                    <input name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="+1 234 567 890" />
                  ) : (
                    <p className="text-slate-800 font-semibold text-lg">{formData.phone || 'Not provided'}</p>
                  )}
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><MapPin size={16} /> Location</label>
                  {isEditing ? (
                    <input name="location" value={formData.location} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="New York, NY" />
                  ) : (
                    <p className="text-slate-800 font-semibold text-lg">{formData.location || 'Not provided'}</p>
                  )}
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><Wrench size={16} /> Professional Skills</label>
                {isEditing ? (
                  <input name="skills" value={formData.skills} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="React, Node.js, TypeScript (comma-separated)" />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.profile?.skills?.length > 0 ? (
                      user.profile.skills.map((skill: string, i: number) => (
                        <span key={i} className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold border border-blue-100">{skill}</span>
                      ))
                    ) : (
                      <p className="text-slate-400 italic">No skills added yet</p>
                    )}
                  </div>
                )}
              </div>

              {/* Education */}
              <div className="space-y-4 pt-6 border-t border-slate-50">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><GraduationCap size={16} /> Education</label>
                {isEditing ? (
                  <textarea name="education" rows={3} value={formData.education} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition resize-none" placeholder="University, Degree, Year..." />
                ) : (
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">{formData.education || 'Not provided'}</p>
                )}
              </div>

              {/* Experience */}
              <div className="space-y-4 pt-6 border-t border-slate-50">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><Briefcase size={16} /> Work Experience</label>
                {isEditing ? (
                  <textarea name="experience" rows={4} value={formData.experience} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition resize-none" placeholder="Company Name, Role, Responsibilities..." />
                ) : (
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">{formData.experience || 'Not provided'}</p>
                )}
              </div>

              {/* Resume */}
              <div className="space-y-4 pt-6 border-t border-slate-50">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500"><FileText size={16} /> Resume Summary</label>
                {isEditing ? (
                  <textarea name="resume" rows={6} value={formData.resume} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition resize-none" placeholder="Paste your detailed resume here..." />
                ) : (
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 max-h-60 overflow-y-auto">
                    <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                      {formData.resume || 'Your resume will appear here once added.'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div className="flex gap-4 pt-10 mt-10 border-t border-slate-100">
                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50"
                >
                  {isLoading ? 'Saving Changes...' : 'Save Profile'}
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-10 py-4 rounded-2xl font-bold border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
                >
                  Discard
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}