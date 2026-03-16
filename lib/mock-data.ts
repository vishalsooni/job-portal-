export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  salary: {
    min: number;
    max: number;
  };
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  experienceLevel: 'Entry' | 'Mid' | 'Senior';
  description: string;
  requirements: string[];
  companyLogo: string;
  postedDate: string;
  applications?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  jobCount: number;
}

export interface Application {
  id: string;
  jobId: string;
  applicantName: string;
  applicantEmail: string;
  resume: string;
  skills: string[];
  appliedDate: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}

export const categories: Category[] = [
  { id: '1', name: 'Technology', icon: 'Code2', jobCount: 245 },
  { id: '2', name: 'Design', icon: 'Palette', jobCount: 89 },
  { id: '3', name: 'Marketing', icon: 'Target', jobCount: 156 },
  { id: '4', name: 'Sales', icon: 'TrendingUp', jobCount: 203 },
  { id: '5', name: 'Human Resources', icon: 'Users', jobCount: 67 },
  { id: '6', name: 'Finance', icon: 'DollarSign', jobCount: 134 },
];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'Tech Innovations Inc',
    location: 'San Francisco, CA',
    category: 'Technology',
    salary: { min: 120000, max: 160000 },
    jobType: 'Remote',
    experienceLevel: 'Senior',
    description: 'We are looking for an experienced Frontend Developer to join our dynamic team. You will work on cutting-edge web technologies and collaborate with a talented group of engineers.',
    requirements: ['React', 'TypeScript', 'Tailwind CSS', '5+ years experience', 'Git proficiency'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=TII',
    postedDate: '2024-03-10',
    applications: 24,
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Creative Studios',
    location: 'New York, NY',
    category: 'Design',
    salary: { min: 85000, max: 115000 },
    jobType: 'Full-time',
    experienceLevel: 'Mid',
    description: 'Join our creative team to design beautiful and intuitive user interfaces. You will work on various projects across different industries.',
    requirements: ['Figma', 'Adobe XD', 'UI/UX principles', '3+ years experience', 'Prototyping'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=CS',
    postedDate: '2024-03-12',
    applications: 18,
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    company: 'StartUp Ventures',
    location: 'Austin, TX',
    category: 'Technology',
    salary: { min: 95000, max: 130000 },
    jobType: 'Full-time',
    experienceLevel: 'Mid',
    description: 'Build scalable web applications with modern technologies. We offer a collaborative environment where you can grow your skills.',
    requirements: ['Node.js', 'React', 'MongoDB', 'AWS', '4+ years experience'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=SV',
    postedDate: '2024-03-08',
    applications: 32,
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'Global Brands Co',
    location: 'Chicago, IL',
    category: 'Marketing',
    salary: { min: 75000, max: 105000 },
    jobType: 'Full-time',
    experienceLevel: 'Mid',
    description: 'Lead our marketing initiatives and develop strategies to increase brand awareness. Manage a team of 5 marketing professionals.',
    requirements: ['Digital marketing', 'Analytics', 'Leadership', '5+ years experience', 'SEO/SEM'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=GB',
    postedDate: '2024-03-11',
    applications: 15,
  },
  {
    id: '5',
    title: 'Sales Representative',
    company: 'Enterprise Solutions',
    location: 'Boston, MA',
    category: 'Sales',
    salary: { min: 60000, max: 90000 },
    jobType: 'Full-time',
    experienceLevel: 'Entry',
    description: 'Start your sales career with a leading enterprise software company. Comprehensive training provided.',
    requirements: ['Sales skills', 'Communication', 'CRM proficiency', 'Negotiation', 'Team player'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=ES',
    postedDate: '2024-03-09',
    applications: 28,
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: 'AI Innovations Ltd',
    location: 'Seattle, WA',
    category: 'Technology',
    salary: { min: 110000, max: 150000 },
    jobType: 'Remote',
    experienceLevel: 'Senior',
    description: 'Work on cutting-edge AI and machine learning projects. Help us build intelligent systems that solve real-world problems.',
    requirements: ['Python', 'Machine Learning', 'TensorFlow', '5+ years experience', 'Statistics'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=AIL',
    postedDate: '2024-03-07',
    applications: 22,
  },
  {
    id: '7',
    title: 'HR Specialist',
    company: 'People First Corp',
    location: 'Denver, CO',
    category: 'Human Resources',
    salary: { min: 55000, max: 75000 },
    jobType: 'Full-time',
    experienceLevel: 'Entry',
    description: 'Support our HR team in recruitment, onboarding, and employee relations. Great learning opportunity in a fast-growing company.',
    requirements: ['HR knowledge', 'Communication', 'Organization', 'HRIS systems', 'Attention to detail'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=PFC',
    postedDate: '2024-03-06',
    applications: 12,
  },
  {
    id: '8',
    title: 'Financial Analyst',
    company: 'Capital Markets Group',
    location: 'New York, NY',
    category: 'Finance',
    salary: { min: 80000, max: 110000 },
    jobType: 'Full-time',
    experienceLevel: 'Mid',
    description: 'Analyze financial data and prepare reports to support strategic decision-making. Work with experienced analysts.',
    requirements: ['Excel', 'Financial modeling', 'SQL', '3+ years experience', 'Accounting knowledge'],
    companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=CMG',
    postedDate: '2024-03-05',
    applications: 19,
  },
];
