export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'recruiter' | 'hr';
  token?: string;
}

export interface Resume {
  id: string;
  fileName: string;
  filePath: string;
  fileType: 'pdf' | 'docx';
  rawText: string;
  uploadDate: string;
  processingStatus: 'pending' | 'processing' | 'completed' | 'failed';
  candidateId?: string;
}

export interface CandidateProfile {
  id: string;
  resumeId: string;
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location?: string;
  };
  skills: string[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  languages: string[];
  projects: Project[];
  aiConfidenceScore: number;
  createdAt: string;
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  year: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
}

export interface ScreeningResult {
  id: string;
  candidateId: string;
  screeningScore: number;
  skillsMatch: number;
  experienceMatch: number;
  educationMatch: number;
  recommendation: 'shortlist' | 'reject' | 'hold';
  shortlistStatus: boolean;
  ranking: number;
  feedback: string;
  createdAt: string;
}

export interface FraudDetection {
  id: string;
  candidateId: string;
  isSuspicious: boolean;
  fraudScore: number;
  flags: string[];
  details: string;
  createdAt: string;
}

export interface Workflow {
  id: string;
  resumeId: string;
  candidateId?: string;
  currentStage: WorkflowStage;
  stages: StageStatus[];
  startTime: string;
  endTime?: string;
  duration?: number;
  status: 'in-progress' | 'completed' | 'failed';
  errorLogs: string[];
}

export type WorkflowStage = 
  | 'upload'
  | 'parsing'
  | 'extraction'
  | 'screening'
  | 'fraud-detection'
  | 'hr-validation'
  | 'recruiter-assignment'
  | 'interview-scheduling'
  | 'notification';

export interface StageStatus {
  stage: WorkflowStage;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  startTime?: string;
  endTime?: string;
  message?: string;
}

export interface Recruiter {
  id: string;
  name: string;
  email: string;
  specialization: string[];
  currentWorkload: number;
  maxWorkload: number;
  assignedCandidates: string[];
  performanceScore: number;
}

export interface Interview {
  id: string;
  candidateId: string;
  recruiterId: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  interviewCode: string;
  meetingLink?: string;
  feedback?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalCandidates: number;
  shortlisted: number;
  rejected: number;
  pending: number;
  interviewsScheduled: number;
  interviewsCompleted: number;
  avgProcessingTime: number;
  fraudDetected: number;
}
