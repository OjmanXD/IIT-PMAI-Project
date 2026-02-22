import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  type: 'interview' | 'reject';
  onGoToDashboard: () => void;
  onReturnToHome: () => void;
}

export function ConfirmationModal({ isOpen, type, onGoToDashboard, onReturnToHome }: ConfirmationModalProps) {
  const isInterview = type === 'interview';
  
  if (!isOpen) return null;
  
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50" />
      <div className="fixed top-[50%] left-[50%] z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg border shadow-lg p-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex flex-col">
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
            isInterview ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {isInterview ? (
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            ) : (
              <XCircle className="h-6 w-6 text-red-600" />
            )}
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {isInterview ? 'Candidate Selected for Interview' : 'Candidate Rejected'}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {isInterview 
              ? 'This candidate has been successfully marked as selected. You can continue managing candidates from the dashboard or return home.'
              : 'This candidate has been marked as rejected. You can review all decisions from the dashboard or return home.'
            }
          </p>
          
          <div className="flex flex-col gap-3">
            <Button 
              onClick={onGoToDashboard}
              className={isInterview ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-900 hover:bg-gray-800'}
              size="lg"
            >
              Go to Dashboard
            </Button>
            <Button 
              onClick={onReturnToHome}
              variant="outline"
              size="lg"
            >
              Return to Home
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}