'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Briefcase, 
  FileText, 
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { 
  authStorage, 
  jobPostingStorage, 
  applicationStorage, 
  getAllApplications,
  getAllUsers 
} from '@/lib/storage';

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    totalUsers: 0,
    pendingApps: 0
  });
  const [recentApps, setRecentApps] = useState<any[]>([]);

  useEffect(() => {
    const user = authStorage.getCurrentUser();
    if (!user || user.userType !== 'admin') {
      router.push('/login');
      return;
    }

    // Data Load karna
    const jobs = jobPostingStorage.getAll();
    const apps = getAllApplications();
    const users = getAllUsers();
    
    setStats({
      totalJobs: jobs.length,
      totalApplications: apps.length,
      totalUsers: users.length,
      pendingApps: apps.filter((a: any) => a.status === 'pending').length
    });

    setRecentApps(apps.slice(0, 5));
  }, [router]);

  const handleStatusUpdate = (appId: string, status: string) => {
    applicationStorage.updateStatus(appId, status);
    // Refresh local state
    const updatedApps = getAllApplications();
    setRecentApps(updatedApps.slice(0, 5));
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Jobs</p>
                <h3 className="text-2xl font-bold">{stats.totalJobs}</h3>
              </div>
              <Briefcase className="text-blue-600 h-8 w-8" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Applications</p>
                <h3 className="text-2xl font-bold">{stats.totalApplications}</h3>
              </div>
              <FileText className="text-green-600 h-8 w-8" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Users</p>
                <h3 className="text-2xl font-bold">{stats.totalUsers}</h3>
              </div>
              <Users className="text-purple-600 h-8 w-8" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Pending</p>
                <h3 className="text-2xl font-bold">{stats.pendingApps}</h3>
              </div>
              <Clock className="text-orange-600 h-8 w-8" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-4 font-medium">Applicant ID</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentApps.map((app: any) => (
                  <tr key={app.id} className="border-b">
                    <td className="p-4">{app.userId}</td>
                    <td className="p-4">
                      <Badge className={app.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}>
                        {app.status}
                      </Badge>
                    </td>
                    <td className="p-4 flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-green-600"
                        onClick={() => handleStatusUpdate(app.id, 'accepted')}
                      >
                        <CheckCircle2 className="h-4 w-4 mr-1" /> Accept
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-red-600"
                        onClick={() => handleStatusUpdate(app.id, 'rejected')}
                      >
                        <XCircle className="h-4 w-4 mr-1" /> Reject
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}