import React from 'react';
import { Users, UserCheck, UserX, Clock, Calendar, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Candidates', value: '1,247', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Shortlisted', value: '342', icon: UserCheck, color: 'bg-green-500', change: '+8%' },
    { label: 'Rejected', value: '678', icon: UserX, color: 'bg-red-500', change: '-3%' },
    { label: 'Pending Review', value: '227', icon: Clock, color: 'bg-yellow-500', change: '+5%' },
    { label: 'Interviews Scheduled', value: '89', icon: Calendar, color: 'bg-purple-500', change: '+15%' },
    { label: 'Avg Processing Time', value: '2.3 min', icon: TrendingUp, color: 'bg-indigo-500', change: '-12%' },
    { label: 'Fraud Detected', value: '23', icon: AlertTriangle, color: 'bg-orange-500', change: '+2%' },
    { label: 'Interviews Completed', value: '156', icon: CheckCircle, color: 'bg-teal-500', change: '+18%' },
  ];

  const weeklyData = [
    { day: 'Mon', candidates: 45, shortlisted: 12 },
    { day: 'Tue', candidates: 52, shortlisted: 18 },
    { day: 'Wed', candidates: 38, shortlisted: 15 },
    { day: 'Thu', candidates: 61, shortlisted: 22 },
    { day: 'Fri', candidates: 48, shortlisted: 16 },
    { day: 'Sat', candidates: 25, shortlisted: 8 },
    { day: 'Sun', candidates: 18, shortlisted: 5 },
  ];

  const processingData = [
    { name: 'Completed', value: 842, color: '#10b981' },
    { name: 'In Progress', value: 227, color: '#f59e0b' },
    { name: 'Failed', value: 178, color: '#ef4444' },
  ];

  const recentActivities = [
    { id: 1, action: 'Resume uploaded', candidate: 'Sarah Johnson', time: '2 minutes ago', status: 'success' },
    { id: 2, action: 'Interview scheduled', candidate: 'Michael Chen', time: '15 minutes ago', status: 'info' },
    { id: 3, action: 'Candidate shortlisted', candidate: 'Emily Davis', time: '1 hour ago', status: 'success' },
    { id: 4, action: 'Fraud detected', candidate: 'John Smith', time: '2 hours ago', status: 'warning' },
    { id: 5, action: 'Resume rejected', candidate: 'David Wilson', time: '3 hours ago', status: 'error' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your recruitment overview.</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Weekly Candidate Flow</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Bar dataKey="candidates" fill="#6366f1" radius={[8, 8, 0, 0]} />
              <Bar dataKey="shortlisted" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Processing Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={processingData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {processingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activities</h2>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'success' ? 'bg-green-500' :
                  activity.status === 'info' ? 'bg-blue-500' :
                  activity.status === 'warning' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}></div>
                <div>
                  <p className="font-semibold text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.candidate}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
