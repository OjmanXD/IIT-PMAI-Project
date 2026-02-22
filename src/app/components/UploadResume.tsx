import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Upload } from 'lucide-react';
import { useState } from 'react';

interface UploadResumeProps {
  onAnalyze: (resume: string) => void;
  onBack: () => void;
  onHomeClick: () => void;
}

export function UploadResume({ onAnalyze, onBack, onHomeClick }: UploadResumeProps) {
  const [resumeText, setResumeText] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, this would parse the PDF
      setResumeText(`[Resume uploaded: ${file.name}]\n\nSample resume content would appear here after PDF parsing...`);
    }
  };

  const handleAnalyze = () => {
    if (resumeText.trim()) {
      onAnalyze(resumeText);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onHomeClick={onHomeClick} />
      
      <div className="max-w-3xl mx-auto px-6 py-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous Step
        </button>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Upload Candidate Resume
          </h1>
          
          <p className="text-gray-600 mb-6">
            Paste resume text or upload a PDF file.
          </p>
          
          <div className="space-y-6">
            {/* File Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 transition-colors">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">
                Drag & drop resume here or browse files
              </p>
              <label className="inline-block">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <span className="text-blue-600 hover:text-blue-700 cursor-pointer underline">
                  Browse Files
                </span>
              </label>
            </div>
            
            {/* Or Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or paste resume text</span>
              </div>
            </div>
            
            {/* Text Area */}
            <div>
              <Textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste resume text here..."
                rows={12}
                className="w-full"
              />
            </div>
            
            <Button 
              onClick={handleAnalyze}
              disabled={!resumeText.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              Analyze Candidate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
