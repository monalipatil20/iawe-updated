import React from 'react';
import { TrendingUp, Users, Clock, Target, Award, AlertTriangle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analytics: React.FC = () => {
  const monthlyData = [
    { month: 'Jan', applications: 120, shortlisted: 45, hired: 12 },
    { month: 'Feb', applications: 145, shortlisted: 52, hired: 15 },
    { month: 'Mar', applications: 132, shortlisted: 48, hired: 14 },
    { month: 'Apr', applications: 168, shortlisted: 61, hired: 18 },
    { month: 'May', applications: 189, shortlisted: 72, hired: 22 },
    { month: 'Jun', applications: 201, shortlisted: 78, hired: 25 },
  ];

  const sourceData = [
    { name: 'LinkedIn', value: 450, color: '#0077b5' },
    { name: 'Indeed', value: 320, color: '#2164f3' },
    { name: 'Company Website', value: 280, color: '#6366f1' },
    { name: 'Referrals', value: 197, color: '#10b981' },
  ];

  const skillsData = [
    { skill: 'React', demand: 95 },
    { skill: 'Node.js', demand: 88 },
    { skill: 'Python', demand: 82 },
    { skill: 'AWS', demand: 78 },
    { skill: 'TypeScript', demand: 75 },
    { skill: 'Docker', demand: 70 },
  ];

  const metrics = [
    { label: 'Time to Hire', value: '18 days', icon: Clock, color: 'bg-blue-500', trend: '-2 days' },
    { label: 'Offer Acceptance', value: '87%', icon: Target, color: 'bg-green-500', trend: '+5%' },
    { label: 'Quality of Hire', value: '4.2/5', icon: Award, color: 'bg-purple-500', trend: '+0.3' },
    { label: 'Cost per Hire', value: '$3,200', icon: TrendingUp, color: 'bg-orange-500', trend: '-$400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Comprehensive recruitment insights and metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`${metric.color} p-3 rounded-lg`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-green-600">{metric.trend}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
            <p className="text-sm text-gray-600">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recruitment Funnel</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Line type="monotone" dataKey="applications" stroke="#6366f1" strokeWidth={2} name="Applications" />
              <Line type="monotone" dataKey="shortlisted" stroke="#10b981" strokeWidth={2} name="Shortlisted" />
              <Line type="monotone" dataKey="hired" stroke="#f59e0b" strokeWidth={2} name="Hired" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Application Sources</h2>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={sourceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {sourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Top Skills in Demand</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={skillsData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" stroke="#6b7280" />
            <YAxis dataKey="skill" type="category" stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Bar dataKey="demand" fill="#6366f1" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <Users className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">1,247</h3>
          <p className="text-blue-100">Total Candidates</p>
          <p className="text-sm mt-2 text-blue-100">+12% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <Target className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">342</h3>
          <p className="text-green-100">Shortlisted</p>
          <p className="text-sm mt-2 text-green-100">27.4% conversion rate</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <Award className="w-12 h-12 mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-2">89</h3>
          <p className="text-purple-100">Hired This Month</p>
          <p className="text-sm mt-2 text-purple-100">26% offer acceptance</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
