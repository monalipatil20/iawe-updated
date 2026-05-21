import React, { useState } from 'react';
import { Search, Filter, Eye, Mail, Phone, MapPin, Award, Briefcase, GraduationCap, Star } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  position: string;
  experience: string;
  education: string;
  skills: string[];
  score: number;
  status: 'shortlisted' | 'rejected' | 'pending';
  appliedDate: string;
  avatar: string;
}

const Candidates: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const candidates: Candidate[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 234 567 8900',
      location: 'San Francisco, CA',
      position: 'Senior Software Engineer',
      experience: '8 years',
      education: 'MS Computer Science',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
      score: 95,
      status: 'shortlisted',
      appliedDate: '2024-01-15',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.c@email.com',
      phone: '+1 234 567 8901',
      location: 'New York, NY',
      position: 'Full Stack Developer',
      experience: '5 years',
      education: 'BS Software Engineering',
      skills: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker'],
      score: 88,
      status: 'shortlisted',
      appliedDate: '2024-01-14',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: '3',
      name: 'Emily Davis',
      email: 'emily.d@email.com',
      phone: '+1 234 567 8902',
      location: 'Austin, TX',
      position: 'Frontend Developer',
      experience: '4 years',
      education: 'BS Computer Science',
      skills: ['React', 'Vue.js', 'CSS', 'JavaScript', 'Figma'],
      score: 82,
      status: 'pending',
      appliedDate: '2024-01-13',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    {
      id: '4',
      name: 'David Wilson',
      email: 'david.w@email.com',
      phone: '+1 234 567 8903',
      location: 'Seattle, WA',
      position: 'Backend Developer',
      experience: '3 years',
      education: 'BS Information Technology',
      skills: ['Java', 'Spring Boot', 'MySQL', 'Redis'],
      score: 65,
      status: 'rejected',
      appliedDate: '2024-01-12',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
    },
    {
      id: '5',
      name: 'Jessica Martinez',
      email: 'jessica.m@email.com',
      phone: '+1 234 567 8904',
      location: 'Boston, MA',
      position: 'DevOps Engineer',
      experience: '6 years',
      education: 'MS Information Systems',
      skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'Jenkins'],
      score: 91,
      status: 'shortlisted',
      appliedDate: '2024-01-11',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150'
    }
  ];

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || candidate.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'shortlisted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidates</h1>
          <p className="text-gray-600 mt-1">Manage and review all candidate applications</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search candidates by name, email, or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>More Filters</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredCandidates.map((candidate) => (
            <div key={candidate.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <img
                    src={candidate.avatar}
                    alt={candidate.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{candidate.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(candidate.status)}`}>
                        {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-indigo-600 font-semibold mb-3">{candidate.position}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{candidate.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{candidate.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{candidate.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm">{candidate.experience} experience</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <GraduationCap className="w-4 h-4" />
                        <span className="text-sm">{candidate.education}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Award className="w-4 h-4" />
                        <span className={`text-sm font-semibold ${getScoreColor(candidate.score)}`}>
                          AI Score: {candidate.score}/100
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-2 ml-4">
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>View Profile</span>
                  </button>
                  <p className="text-xs text-gray-500">Applied: {candidate.appliedDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCandidates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No candidates found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Candidates;
