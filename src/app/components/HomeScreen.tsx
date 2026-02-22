import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

interface HomeScreenProps {
  onStartScreening: () => void;
  onGoToDashboard: () => void;
  onHomeClick: () => void;
}

export function HomeScreen({ onStartScreening, onGoToDashboard, onHomeClick }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onHomeClick={onHomeClick} />
      
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Sparkles className="h-8 w-8 text-blue-600" />
          </div>
          
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">
            AI-Powered Recruiting Assistant
          </h1>
          
          <p className="text-xl text-gray-600 mb-6">
            Screen candidates faster, consistently, and at scale.
          </p>
          
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Recruit-AI helps small teams evaluate resumes, score candidate fit, and take action 
            in minutes instead of hours.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Button 
              onClick={onStartScreening}
              className="bg-blue-600 hover:bg-blue-700 px-8"
              size="lg"
            >
              Start Screening Candidates
            </Button>
            
            <Button 
              onClick={onGoToDashboard}
              variant="outline"
              size="lg"
            >
              Go to Dashboard
            </Button>
          </div>
          
          <p className="text-sm text-gray-500 mt-8">
            No setup required. Begin by uploading a job description.
          </p>
        </div>
      </div>
    </div>
  );
}
