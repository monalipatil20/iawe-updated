import React from 'react';
import { Upload, Brain, CheckCircle, Clock, AlertCircle, Mail, Calendar, Target, FileText, Zap } from 'lucide-react';
import { usePipeline } from '../context/PipelineContext';

const AIPipeline: React.FC = () => {
  const { workflows } = usePipeline();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500 animate-pulse';
      case 'failed': return 'bg-red-500';
      default: return 'bg-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress': return <Clock className="w-5 h-5 text-blue-600 animate-spin" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-600" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getWorkflowStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Pipeline</h1>
          <p className="text-gray-600 mt-1">Real-time tracking of automated recruitment workflow</p>
        </div>
        <div className="flex items-center space-x-2 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 rounded-lg border border-indigo-200">
          <Zap className="w-5 h-5 text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-900">
            {workflows.filter(w => w.status === 'processing').length} Active Workflows
          </span>
        </div>
      </div>

      {/* Pipeline Overview */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-6">Complete AI Recruitment Pipeline</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Upload, label: 'Application Intake', color: 'bg-white/20' },
            { icon: Brain, label: 'AI Screening', color: 'bg-white/20' },
            { icon: Target, label: 'Smart Shortlisting', color: 'bg-white/20' },
            { icon: Calendar, label: 'Interview Scheduling', color: 'bg-white/20' },
            { icon: CheckCircle, label: 'Decision Engine', color: 'bg-white/20' },
            { icon: Mail, label: 'Email Notification', color: 'bg-white/20' }
          ].map((stage, index) => (
            <div key={index} className={`${stage.color} backdrop-blur-sm rounded-lg p-4 text-center`}>
              <div className="flex justify-center mb-2">
                <stage.icon className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold">{stage.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {workflows.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No workflows yet</h3>
          <p className="text-gray-600 mb-6">Upload a resume to start the AI processing pipeline</p>
          <a 
            href="/upload" 
            className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span>Upload Resume</span>
          </a>
        </div>
      )}

      {/* Active Workflows */}
      <div className="space-y-4">
        {workflows.map((workflow) => (
          <div key={workflow.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200">
            {/* Workflow Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{workflow.candidateName}</h3>
                    <p className="text-sm text-gray-600">{workflow.resumeFile}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getWorkflowStatusColor(workflow.status)}`}>
                    {workflow.status.charAt(0).toUpperCase() + workflow.status.slice(1)}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">Uploaded: {workflow.uploadTime}</p>
                  <p className="text-xs text-gray-500">Workflow ID: {workflow.id}</p>
                </div>
              </div>
            </div>

            {/* Pipeline Stages */}
            <div className="p-6">
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-8 left-8 right-8 h-1 bg-gray-200">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${(workflow.currentStage / workflow.stages.length) * 100}%` }}
                  ></div>
                </div>

                {/* Stages */}
                <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {workflow.stages.map((stage, index) => (
                    <div key={stage.id} className="flex flex-col items-center">
                      {/* Stage Icon */}
                      <div className={`w-16 h-16 rounded-full ${getStatusColor(stage.status)} flex items-center justify-center mb-3 shadow-lg z-10 border-4 border-white`}>
                        <stage.icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Stage Info */}
                      <div className="text-center">
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">{stage.name}</h4>
                        <p className="text-xs text-gray-600 mb-2">{stage.description}</p>
                        {stage.timestamp && (
                          <p className="text-xs text-gray-500 font-mono">{stage.timestamp}</p>
                        )}
                        {stage.details && (
                          <div className="mt-2 bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-700">{stage.details}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Workflow Actions */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(workflow.status)}
                  <span className="text-sm font-medium text-gray-700">
                    Stage {workflow.currentStage} of {workflow.stages.length}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  Progress: <span className="font-semibold text-indigo-600">
                    {Math.round((workflow.currentStage / workflow.stages.length) * 100)}%
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700">
                  View Details
                </button>
                {workflow.status === 'completed' && (
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold">
                    View Candidate Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline Statistics */}
      {workflows.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Upload className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {workflows.length}
            </h3>
            <p className="text-sm text-gray-600">Total Workflows</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {workflows.filter(w => w.status === 'completed').length}
            </h3>
            <p className="text-sm text-gray-600">Completed</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {workflows.filter(w => w.status === 'processing').length}
            </h3>
            <p className="text-sm text-gray-600">In Progress</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">2.3 min</h3>
            <p className="text-sm text-gray-600">Avg Processing Time</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPipeline;
