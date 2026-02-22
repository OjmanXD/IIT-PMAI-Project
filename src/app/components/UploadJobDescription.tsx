import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface UploadJobDescriptionProps {
  onContinue: (jobDescription: string) => void;
  onBack: () => void;
  onHomeClick: () => void;
}

export function UploadJobDescription({ onContinue, onBack, onHomeClick }: UploadJobDescriptionProps) {
  const [jobDescription, setJobDescription] = useState(`Senior Frontend Developer

We're looking for an experienced Frontend Developer to join our engineering team.

Requirements:
• 5+ years of experience with React and TypeScript
• Strong understanding of modern web technologies (HTML5, CSS3, ES6+)
• Experience with state management libraries (Redux, MobX, or similar)
• Proven track record of building scalable web applications
• Excellent problem-solving and communication skills

Nice to have:
• Experience with Next.js or similar frameworks
• Knowledge of UI/UX design principles
• Contributions to open-source projects`);

  const handleContinue = () => {
    if (jobDescription.trim()) {
      onContinue(jobDescription);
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
            Upload Job Description
          </h1>
          
          <p className="text-gray-600 mb-6">
            Define the role so Recruit-AI knows what great looks like.
          </p>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="job-description" className="block text-sm font-medium text-gray-700 mb-2">
                Job Description
              </label>
              <Textarea
                id="job-description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={16}
                className="w-full"
              />
            </div>
            
            <Button 
              onClick={handleContinue}
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              Continue to Upload Resume
            </Button>
            
            <p className="text-sm text-gray-500 text-center">
              You can edit this later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
