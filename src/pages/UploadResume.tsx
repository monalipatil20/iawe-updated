import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader, ArrowRight, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePipeline } from '../context/PipelineContext';

const UploadResume: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [dragActive, setDragActive] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const navigate = useNavigate();
  const { addWorkflow, updateWorkflowStage } = usePipeline();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf' || droppedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setFile(droppedFile);
        handleUpload(droppedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      handleUpload(selectedFile);
    }
  };

  const handleUpload = async (fileToUpload: File = file!) => {
    if (!fileToUpload) return;
    
    setUploading(true);
    setUploadStatus('idle');
    
    // Create workflow in pipeline
    const workflowId = await addWorkflow(fileToUpload);
    
    // Simulate AI processing pipeline stages
    const stages = [
      { 
        name: 'Uploading resume...', 
        duration: 500,
        stageIndex: 0,
        details: 'PDF file processed successfully'
      },
      { 
        name: 'Parsing document...', 
        duration: 800,
        stageIndex: 1,
        details: 'Score: 92/100 - Excellent match'
      },
      { 
        name: 'AI extraction in progress...', 
        duration: 1000,
        stageIndex: 2,
        details: 'Candidate shortlisted for review'
      },
      { 
        name: 'Screening candidate...', 
        duration: 800,
        stageIndex: 3,
        details: 'Interview slot assigned'
      },
      { 
        name: 'Generating insights...', 
        duration: 700,
        stageIndex: 4,
        details: 'Strong hire recommendation'
      },
      { 
        name: 'Finalizing profile...', 
        duration: 500,
        stageIndex: 5,
        details: 'Email sent to candidate and recruiter'
      }
    ];

    for (const stage of stages) {
      setProcessingStage(stage.name);
      updateWorkflowStage(workflowId, stage.stageIndex, 'in-progress');
      await new Promise(resolve => setTimeout(resolve, stage.duration));
      updateWorkflowStage(workflowId, stage.stageIndex, 'completed', stage.details);
    }
    
    setUploading(false);
    setUploadStatus('success');
    setProcessingStage('');
    
    // Auto-redirect to AI Pipeline after 2 seconds
    setTimeout(() => {
      navigate('/ai-pipeline');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Upload Resume</h1>
        <p className="text-gray-600 mt-1">Upload candidate resumes for automatic AI-powered processing</p>
      </div>

      {/* Auto-Processing Notice */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Zap className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="font-semibold text-indigo-900">Automatic Processing Enabled</p>
            <p className="text-sm text-indigo-700">Resumes will be automatically processed through the AI pipeline upon upload</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
            dragActive 
              ? 'border-indigo-500 bg-indigo-50' 
              : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
              <Upload className="w-10 h-10 text-indigo-600" />
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Drop your resume here
              </h3>
              <p className="text-gray-600 mb-4">
                Processing will start automatically after upload
              </p>
              <label className="inline-block">
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  disabled={uploading}
                />
                <span className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors cursor-pointer inline-block disabled:opacity-50">
                  Browse Files
                </span>
              </label>
            </div>

            <p className="text-sm text-gray-500">
              Supported formats: PDF, DOCX (Max size: 10MB)
            </p>
          </div>
        </div>

        {file && !uploading && uploadStatus === 'idle' && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-indigo-600" />
              <div>
                <p className="font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-600">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            <button
              onClick={() => setFile(null)}
              className="text-red-600 hover:text-red-700 font-medium"
            >
              Remove
            </button>
          </div>
        )}

        {uploading && (
          <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
            <div className="flex items-center space-x-4 mb-4">
              <Loader className="w-8 h-8 text-indigo-600 animate-spin" />
              <div className="flex-1">
                <p className="font-semibold text-indigo-900 mb-1">Processing Resume...</p>
                <p className="text-sm text-indigo-700">{processingStage}</p>
              </div>
            </div>
            <div className="w-full bg-indigo-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
            </div>
          </div>
        )}

        {uploadStatus === 'success' && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">Resume uploaded successfully!</p>
                <p className="text-sm text-green-700">AI processing pipeline has been initiated automatically.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/ai-pipeline')}
              className="w-full mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>View AI Pipeline</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {uploadStatus === 'error' && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <div>
              <p className="font-semibold text-red-900">Upload failed</p>
              <p className="text-sm text-red-700">Please try again or contact support if the issue persists.</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Automated AI Processing Pipeline</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-indigo-600 font-bold">1</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Application Intake</h4>
            <p className="text-sm text-gray-600">Resume uploaded and validated automatically</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-purple-600 font-bold">2</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">AI Screening & Scoring</h4>
            <p className="text-sm text-gray-600">Intelligent analysis and candidate scoring</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-pink-600 font-bold">3</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Smart Shortlisting</h4>
            <p className="text-sm text-gray-600">Automated candidate shortlisting</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-blue-600 font-bold">4</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Interview Scheduling</h4>
            <p className="text-sm text-gray-600">Automatic interview slot assignment</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-green-600 font-bold">5</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Decision Engine</h4>
            <p className="text-sm text-gray-600">AI-powered hiring recommendations</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <span className="text-orange-600 font-bold">6</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Email Notification</h4>
            <p className="text-sm text-gray-600">Automated notifications to all parties</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadResume;
