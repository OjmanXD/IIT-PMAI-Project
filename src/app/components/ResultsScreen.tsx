import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, TrendingUp, AlertCircle, FileText } from 'lucide-react';

interface ResultsScreenProps {
  onDraftEmail: () => void;
  onReject: () => void;
  onBack: () => void;
  onHomeClick: () => void;
  candidateName?: string;
  decisionMade?: boolean;
}

export function ResultsScreen({ 
  onDraftEmail, 
  onReject, 
  onBack, 
  onHomeClick,
  candidateName = 'Sarah Chen',
  decisionMade = false
}: ResultsScreenProps) {
  const fitScore = 82;
  const recommendation = 'Proceed to Interview';
  
  const strengths = [
    'Strong proficiency in React and TypeScript with 6+ years of experience',
    'Demonstrated expertise in modern frontend architecture and state management',
    'Proven track record at well-known tech companies',
    'Active open-source contributor with leadership experience'
  ];
  
  const gaps = [
    'Limited explicit Next.js experience mentioned in resume',
    'No specific mention of design system implementation',
    'Could benefit from more detail on team collaboration methods'
  ];
  
  const summary = `${candidateName} is a strong candidate for the Senior Frontend Developer position. Their extensive experience with React and TypeScript aligns well with our core requirements. They have worked at reputable companies and have demonstrated technical leadership. While there are a few minor gaps in the experience profile, their overall qualifications exceed the baseline requirements and they show strong potential for success in this role.`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onHomeClick={onHomeClick} />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous Step
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Score Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <p className="text-sm text-gray-600 mb-2">Fit Score</p>
                <div className="text-5xl font-bold text-gray-900 mb-1">
                  {fitScore}
                  <span className="text-2xl text-gray-500">/100</span>
                </div>
                <div className="mt-4">
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    {recommendation}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
              <p className="text-sm text-blue-900">
                <strong>Candidate:</strong> {candidateName}
              </p>
              <p className="text-sm text-blue-800 mt-1">
                Senior Frontend Developer
              </p>
            </div>
          </div>
          
          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-3 mb-4">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Key Strengths</h2>
                  <ul className="space-y-2">
                    {strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">•</span>
                        <span className="text-gray-700">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Key Gaps</h2>
                  <ul className="space-y-2">
                    {gaps.map((gap, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-orange-600 mt-1">•</span>
                        <span className="text-gray-700">{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">AI Summary</h2>
                  <p className="text-gray-700 leading-relaxed">
                    {summary}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button 
                onClick={onDraftEmail}
                disabled={decisionMade}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                size="lg"
              >
                Draft Interview Email
              </Button>
              <Button 
                onClick={onReject}
                disabled={decisionMade}
                variant="outline"
                className="flex-1 border-red-300 text-red-700 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                size="lg"
              >
                Reject Candidate
              </Button>
            </div>
            
            {decisionMade && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                <p className="text-sm text-blue-900 font-medium">
                  Decision recorded. Please use the modal to proceed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}