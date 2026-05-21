import React from 'react';
import { UserCheck, TrendingUp, Users, Award } from 'lucide-react';

const Recruiters: React.FC = () => {
  const recruiters = [
    {
      id: '1',
      name: 'Alex Thompson',
      email: 'alex.t@company.com',
      specialization: ['Frontend', 'UI/UX', 'React'],
      currentWorkload: 12,
      maxWorkload: 20,
      assignedCandidates: 12,
      performanceScore: 94,
      interviewsCompleted: 45,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    },
    {
      id: '2',
      name: 'Maria Garcia',
      email: 'maria.g@company.com',
      specialization: ['Backend', 'DevOps', 'Cloud'],
      currentWorkload: 8,
      maxWorkload: 15,
      assignedCandidates: 8,
      performanceScore: 91,
      interviewsCompleted: 38,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150'
    },
    {
      id: '3',
      name: 'James Wilson',
      email: 'james.w@company.com',
      specialization: ['Full Stack', 'Mobile', 'AI/ML'],
      currentWorkload: 15,
      maxWorkload: 20,
      assignedCandidates: 15,
      performanceScore: 88,
      interviewsCompleted: 52,
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150'
    },
    {
      id: '4',
      name: 'Sophie Chen',
      email: 'sophie.c@company.com',
      specialization: ['Data Science', 'Analytics', 'Python'],
      currentWorkload: 6,
      maxWorkload: 15,
      assignedCandidates: 6,
      performanceScore: 96,
      interviewsCompleted: 29,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
    }
  ];

  const getWorkloadColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 80) return 'bg-red-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recruiters</h1>
          <p className="text-gray-600 mt-1">Manage recruiter assignments and performance</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg">
          Add Recruiter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <UserCheck className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{recruiters.length}</h3>
          <p className="text-sm text-gray-600">Active Recruiters</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {recruiters.reduce((sum, r) => sum + r.assignedCandidates, 0)}
          </h3>
          <p className="text-sm text-gray-600">Total Assignments</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">92%</h3>
          <p className="text-sm text-gray-600">Avg Performance</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {recruiters.reduce((sum, r) => sum + r.interviewsCompleted, 0)}
          </h3>
          <p className="text-sm text-gray-600">Interviews Completed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recruiters.map((recruiter) => (
          <div key={recruiter.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-start space-x-4">
              <img
                src={recruiter.avatar}
                alt={recruiter.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{recruiter.name}</h3>
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold text-gray-900">{recruiter.performanceScore}%</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{recruiter.email}</p>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Workload</span>
                    <span className="font-semibold text-gray-900">
                      {recruiter.currentWorkload}/{recruiter.maxWorkload}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getWorkloadColor(recruiter.currentWorkload, recruiter.maxWorkload)}`}
                      style={{ width: `${(recruiter.currentWorkload / recruiter.maxWorkload) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {recruiter.specialization.map((spec, index) => (
                    <span key={index} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{recruiter.assignedCandidates}</p>
                    <p className="text-xs text-gray-600">Assigned</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{recruiter.interviewsCompleted}</p>
                    <p className="text-xs text-gray-600">Completed</p>
                  </div>
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recruiters;
