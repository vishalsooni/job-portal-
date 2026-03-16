'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
// Empty import hata diya kyunki ye error de raha tha
import { ArrowLeft, Calendar, MapPin, DollarSign, SearchX } from 'lucide-react';
import { authStorage, applicationStorage, getAllApplications } from '../../lib/storage';import { mockJobs } from '@/lib/mock-data';

export default function ApplicationsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = authStorage.getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }

    if (currentUser.userType !== 'job-seeker') {
      router.push('/');
      return;
    }

    setUser(currentUser);
    loadApplications(currentUser.id);
  }, [router]);

  // ... upar ke saare imports same rahenge ...

  const loadApplications = (userId: string) => {
    const userApps = applicationStorage.getApplicationsByUser(userId);
    
    // Yahan (app: any) likhne se second error khatam ho jayega
    const enrichedApps = userApps.map((app: any) => {
      const job = mockJobs.find((j: any) => j.id === app.jobId);
      return {
        ...app,
        job,
      };
    });
    setApplications(enrichedApps);
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="p-8">
          <p className="text-slate-600">Loading applications...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="mb-6 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-slate-900 mb-2 text-balance">
            My Applications
          </h1>
          <p className="text-slate-600">
            Track your job applications and their status
          </p>
        </div>

        {/* Applications List */}
        {applications.length === 0 ? (
          // Yahan error tha, maine ise standard Card se replace kar diya hai
          <Card className="p-12 text-center flex flex-col items-center justify-center bg-white border-dashed">
            <SearchX className="h-12 w-12 text-slate-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No applications yet</h3>
            <p className="text-slate-600 mb-6 max-w-sm">
              You haven't applied for any jobs yet. Start exploring opportunities!
            </p>
            <Link href="/jobs">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Browse Jobs
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {applications.map(app => (
              <Card key={app.id} className="p-6 hover:shadow-md transition-shadow">
                {app.job ? (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-slate-900 mb-1">
                          {app.job.title}
                        </h3>
                        <p className="text-slate-600 mb-3">{app.job.company}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline">{app.job.location}</Badge>
                          <Badge variant="outline">{app.job.category}</Badge>
                          <Badge
                            className={`${
                              app.status === 'accepted'
                                ? 'bg-green-100 text-green-700'
                                : app.status === 'rejected'
                                  ? 'bg-red-100 text-red-700'
                                  : app.status === 'reviewed'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                      <Link href={`/jobs/${app.job.id}`}>
                        <Button variant="outline">View Job</Button>
                      </Link>
                    </div>

                    {/* Job Info */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                      <div className="text-sm">
                        <p className="text-slate-600 mb-1 flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Applied
                        </p>
                        <p className="font-semibold text-slate-900">
                          {app.appliedDate}
                        </p>
                      </div>
                      <div className="text-sm">
                        <p className="text-slate-600 mb-1 flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          Salary
                        </p>
                        <p className="font-semibold text-slate-900">
                          ${app.job.salary.min.toLocaleString()} - $
                          {app.job.salary.max.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-sm">
                        <p className="text-slate-600 mb-1 flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Type
                        </p>
                        <p className="font-semibold text-slate-900">
                          {app.job.jobType}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-600">
                    <p>Job no longer available</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}