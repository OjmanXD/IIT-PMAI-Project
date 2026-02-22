import { Navigation } from './Navigation';
import { Progress } from './ui/progress';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ProcessingScreenProps {
  onComplete: () => void;
  onHomeClick: () => void;
}

const steps = [
  { id: 1, label: 'Parsing resume', duration: 800 },
  { id: 2, label: 'Comparing skills', duration: 1000 },
  { id: 3, label: 'Scoring candidate', duration: 900 },
  { id: 4, label: 'Generating recommendation', duration: 700 }
];

export function ProcessingScreen({ onComplete, onHomeClick }: ProcessingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepTimer: number;
    let progressTimer: number;

    const runSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(i);
        
        // Animate progress for this step
        const stepProgress = (i / steps.length) * 100;
        const nextProgress = ((i + 1) / steps.length) * 100;
        
        const startTime = Date.now();
        const duration = steps[i].duration;
        
        progressTimer = window.setInterval(() => {
          const elapsed = Date.now() - startTime;
          const stepPercentage = Math.min(elapsed / duration, 1);
          const currentProgress = stepProgress + (nextProgress - stepProgress) * stepPercentage;
          setProgress(currentProgress);
        }, 16);
        
        await new Promise(resolve => {
          stepTimer = window.setTimeout(resolve, duration);
        });
        
        clearInterval(progressTimer);
      }
      
      setProgress(100);
      setTimeout(onComplete, 500);
    };

    runSteps();

    return () => {
      clearTimeout(stepTimer);
      clearInterval(progressTimer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onHomeClick={onHomeClick} />
      
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
          </div>
          
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Analyzing Candidate Fit
          </h1>
          
          <p className="text-gray-600 mb-8">
            Recruit-AI is evaluating the resume against the job description.
          </p>
          
          <Progress value={progress} className="mb-8" />
          
          <div className="space-y-3 mb-8">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  index < currentStep 
                    ? 'bg-green-50' 
                    : index === currentStep 
                    ? 'bg-blue-50' 
                    : 'bg-gray-50'
                }`}
              >
                {index < currentStep ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                ) : index === currentStep ? (
                  <Loader2 className="h-5 w-5 text-blue-600 animate-spin flex-shrink-0" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                )}
                <span className={`${
                  index <= currentStep ? 'text-gray-900 font-medium' : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
          
          <p className="text-sm text-gray-500">
            This usually takes a few seconds.
          </p>
        </div>
      </div>
    </div>
  );
}
