// lib/storage.ts

export const authStorage = {
  getCurrentUser: () => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }
};

export const getAllUsers = () => {
  if (typeof window !== 'undefined') {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  }
  return [];
};

export const applicationStorage = {
  getApplicationsByUser: (userId: string) => {
    if (typeof window !== 'undefined') {
      const apps = localStorage.getItem('applications');
      const allApps = apps ? JSON.parse(apps) : [];
      return allApps.filter((app: any) => app.userId === userId);
    }
    return [];
  },
  // DASHBOARD ERROR FIX: updateStatus function add kiya
  updateStatus: (appId: string, status: string) => {
    if (typeof window !== 'undefined') {
      const apps = localStorage.getItem('applications');
      let allApps = apps ? JSON.parse(apps) : [];
      allApps = allApps.map((app: any) => 
        app.id === appId ? { ...app, status } : app
      );
      localStorage.setItem('applications', JSON.stringify(allApps));
    }
  }
};

// DASHBOARD ERROR FIX: jobPostingStorage object add kiya
export const jobPostingStorage = {
  getAll: () => {
    if (typeof window !== 'undefined') {
      const jobs = localStorage.getItem('jobs');
      return jobs ? JSON.parse(jobs) : [];
    }
    return [];
  }
};

export const getAllApplications = () => {
  if (typeof window !== 'undefined') {
    const apps = localStorage.getItem('applications');
    return apps ? JSON.parse(apps) : [];
  }
  return [];
};