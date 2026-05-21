import React, { useState } from 'react';
import { Calendar, Clock, Video, MapPin, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const Interviews: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'scheduled' | 'completed' | 'cancelled'>('scheduled');

  const interviews = [
    {
      id: '1',
      candidateName: 'Sarah Johnson',
      candidateEmail: 'sarah.j@email.com',
      position: 'Senior Software Engineer',
      recruiterName: 'Alex Thompson',
      date: '2024-01-20',
      time: '10:00 AM',
      duration: 60,
      status: 'scheduled',
      interviewCode: 'INT-2024-001',
      meetingLink: 'https://meet.example.com/abc123',
      type: 'Technical Round',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
    },
    {
      id: '2',
      candidateName: 'Michael Chen',
      candidateEmail: 'michael.c@email.com',
      position: 'Full Stack Developer',
      recruiterName: 'Maria Garcia',
      date: '2024-01-20',
      time: '02:00 PM',
      duration: 45,
      status: 'scheduled',
      interviewCode: 'INT-2024-002',
      meetingLink: 'https://meet.example.com/def456',
      type: 'HR Round',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: '3',
      candidateName: 'Emily Davis',
      candidateEmail: 'emily.d@email.com',
      position: 'Frontend Developer',
      recruiterName: 'James Wilson',
      date: '2024-01-21',
      time: '11:00 AM',
      duration: 60,
      status: 'scheduled',
      interviewCode: 'INT-2024-003',
      meetingLink: 'https://meet.example.com/ghi789',
      type: 'Technical Round',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    {
      id: '4',
      candidateName: 'Jessica Martinez',
      candidateEmail: 'jessica.m@email.com',
      position: 'DevOps Engineer',
      recruiterName: 'Sophie Chen',
      date: '2024-01-18',
      time: '03:00 PM',
      duration: 60,
      status: 'completed',
      interviewCode: 'INT-2024-004',
      feedback: 'Excellent technical skills and communication',
      type: 'Final Round',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150'
    },
    {
      id: '5',
      candidateName: 'David Wilson',
      candidateEmail: 'david.w@email.com',
      position: 'Backend Developer',
      recruiterName: 'Alex Thompson',
      date: '2024-01-17',
      time: '10:00 AM',
      duration: 45,
      status: 'cancelled',
      interviewCode: 'INT-2024-005',
      reason: 'Candidate withdrew application',
      type: 'HR Round',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
    }
  ];

  const filteredInterviews = interviews.filter(interview => interview.status === selectedTab);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="w-5 h-5 text-blue-600" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'cancelled': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Interviews</h1>
          <p className="text-gray-600 mt-1">Manage and track all interview schedules</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg">
          Schedule Interview
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedTab('scheduled')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              selectedTab === 'scheduled'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Scheduled ({interviews.filter(i => i.status === 'scheduled').length})
          </button>
          <button
            onClick={() => setSelectedTab('completed')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              selectedTab === 'completed'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Completed ({interviews.filter(i => i.status === 'completed').length})
          </button>
          <button
            onClick={() => setSelectedTab('cancelled')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              selectedTab === 'cancelled'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Cancelled ({interviews.filter(i => i.status === 'cancelled').length})
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredInterviews.map((interview) => (
          <div key={interview.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <img
                  src={interview.avatar}
                  alt={interview.candidateName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{interview.candidateName}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(interview.status)}`}>
                      {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">
                      {interview.type}
                    </span>
                  </div>
                  <p className="text-indigo-600 font-semibold mb-3">{interview.position}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{interview.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{interview.time} ({interview.duration} min)</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <User className="w-4 h-4" />
                      <span className="text-sm">Recruiter: {interview.recruiterName}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Code: {interview.interviewCode}</span>
                    </div>
                  </div>

                  {interview.status === 'scheduled' && interview.meetingLink && (
                    <a
                      href={interview.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      <Video className="w-4 h-4" />
                      <span>Join Meeting</span>
                    </a>
                  )}

                  {interview.status === 'completed' && interview.feedback && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-800">
                        <strong>Feedback:</strong> {interview.feedback}
                      </p>
                    </div>
                  )}

                  {interview.status === 'cancelled' && interview.reason && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-800">
                        <strong>Reason:</strong> {interview.reason}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end space-y-2 ml-4">
                {interview.status === 'scheduled' && (
                  <>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold">
                      Reschedule
                    </button>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold">
                      Cancel
                    </button>
                  </>
                )}
                {interview.status === 'completed' && (
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
                    View Feedback
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredInterviews.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 text-lg">No {selectedTab} interviews found</p>
        </div>
      )}
    </div>
  );
};

export default Interviews;
