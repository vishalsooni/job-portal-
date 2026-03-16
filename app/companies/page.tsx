'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase } from 'lucide-react';
import { mockJobs } from '@/lib/mock-data';

interface Company {
  name: string;
  jobCount: number;
  description: string;
}

export default function CompaniesPage() {
  // Get unique companies from mock jobs
  const companies = Array.from(
    mockJobs.reduce((map, job) => {
      if (!map.has(job.company)) {
        map.set(job.company, {
          name: job.company,
          jobCount: 0,
          description: 'A company actively hiring talented professionals. Check out our open positions and join our team!',
        });
      }
      map.get(job.company)!.jobCount += 1;
      return map;
    }, new Map<string, Company>())
  ).map(([, company]) => company)
    .sort((a, b) => b.jobCount - a.jobCount);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Explore Top Companies
          </h1>
          <p className="text-lg text-slate-600 text-balance">
            Browse and discover amazing companies hiring on JobHub
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map(company => (
            <Card
              key={company.name}
              className="p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {company.name}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                {company.description}
              </p>

              <div className="mb-4">
                <Badge className="bg-blue-100 text-blue-700">
                  {company.jobCount} {company.jobCount === 1 ? 'job' : 'jobs'} hiring
                </Badge>
              </div>

              <Link
                href={`/jobs?search=${encodeURIComponent(company.name)}`}
              >
                <Button
                  variant="outline"
                  className="w-full group"
                >
                  View Jobs
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
