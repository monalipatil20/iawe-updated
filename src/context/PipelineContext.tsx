import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Upload, Brain, Target, Calendar, CheckCircle, Mail } from 'lucide-react';

interface PipelineStage {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'pending' | 'failed';
  icon: React.ElementType;
  description: string;
  timestamp?: string;
  details?: string;
}

export interface WorkflowItem {
  id: string;
  candidateName: string;
  resumeFile: string;
  uploadTime: string;
  currentStage: number;
  status: 'processing' | 'completed' | 'failed';
  stages: PipelineStage[];
}

interface PipelineContextType {
  workflows: WorkflowItem[];
  addWorkflow: (file: File) => Promise<string>;
  updateWorkflowStage: (workflowId: string, stageIndex: number, status: 'completed' | 'in-progress' | 'failed', details?: string) => void;
}

const PipelineContext = createContext<PipelineContextType | undefined>(undefined);

const createInitialStages = (): PipelineStage[] => [
  {
    id: 'intake',
    name: 'Application Intake',
    status: 'pending',
    icon: Upload,
    description: 'Resume uploaded and validated'
  },
  {
    id: 'screening',
    name: 'AI Screening & Scoring',
    status: 'pending',
    icon: Brain,
    description: 'AI analysis in progress'
  },
  {
    id: 'shortlisting',
    name: 'Smart Shortlisting',
    status: 'pending',
    icon: Target,
    description: 'Evaluating candidate fit'
  },
  {
    id: 'scheduling',
    name: 'Interview Scheduling',
    status: 'pending',
    icon: Calendar,
    description: 'Scheduling interview'
  },
  {
    id: 'decision',
    name: 'Decision Engine',
    status: 'pending',
    icon: CheckCircle,
    description: 'Generating recommendation'
  },
  {
    id: 'notification',
    name: 'Email Notification',
    status: 'pending',
    icon: Mail,
    description: 'Sending notifications'
  }
];

export const PipelineProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([]);

  const addWorkflow = async (file: File): Promise<string> => {
    const workflowId = `WF-${Date.now()}`;
    const now = new Date();
    const timeString = now.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true 
    });

    const newWorkflow: WorkflowItem = {
      id: workflowId,
      candidateName: file.name.replace(/\.(pdf|docx)$/i, '').replace(/_/g, ' '),
      resumeFile: file.name,
      uploadTime: timeString,
      currentStage: 0,
      status: 'processing',
      stages: createInitialStages()
    };

    setWorkflows(prev => [newWorkflow, ...prev]);
    return workflowId;
  };

  const updateWorkflowStage = (
    workflowId: string, 
    stageIndex: number, 
    status: 'completed' | 'in-progress' | 'failed',
    details?: string
  ) => {
    setWorkflows(prev => prev.map(workflow => {
      if (workflow.id === workflowId) {
        const updatedStages = [...workflow.stages];
        const now = new Date();
        const timestamp = now.toLocaleTimeString('en-US', { 
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          hour12: true 
        });

        updatedStages[stageIndex] = {
          ...updatedStages[stageIndex],
          status,
          timestamp,
          details
        };

        return {
          ...workflow,
          stages: updatedStages,
          currentStage: status === 'completed' ? stageIndex + 1 : stageIndex,
          status: stageIndex === workflow.stages.length - 1 && status === 'completed' 
            ? 'completed' 
            : status === 'failed' 
            ? 'failed' 
            : 'processing'
        };
      }
      return workflow;
    }));
  };

  return (
    <PipelineContext.Provider value={{ workflows, addWorkflow, updateWorkflowStage }}>
      {children}
    </PipelineContext.Provider>
  );
};

export const usePipeline = () => {
  const context = useContext(PipelineContext);
  if (!context) {
    throw new Error('usePipeline must be used within PipelineProvider');
  }
  return context;
};
