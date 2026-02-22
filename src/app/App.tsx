import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { UploadJobDescription } from './components/UploadJobDescription';
import { UploadResume } from './components/UploadResume';
import { ProcessingScreen } from './components/ProcessingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Dashboard } from './components/Dashboard';
import { ConfirmationModal } from './components/ConfirmationModal';

type Screen = 
  | 'login' 
  | 'home' 
  | 'uploadJob' 
  | 'uploadResume' 
  | 'processing' 
  | 'results' 
  | 'dashboard';

interface Candidate {
  id: string;
  name: string;
  role: string;
  score: number;
  status: 'selected' | 'rejected';
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [screenHistory, setScreenHistory] = useState<Screen[]>(['login']);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'interview' | 'reject'>('interview');
  const [decisionMade, setDecisionMade] = useState(false);

  const navigateTo = (screen: Screen) => {
    setScreenHistory([...screenHistory, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    // Prevent going back to results screen if a decision has been made
    if (currentScreen === 'results' && decisionMade) {
      return;
    }
    
    if (screenHistory.length > 1) {
      const newHistory = screenHistory.slice(0, -1);
      const previousScreen = newHistory[newHistory.length - 1];
      
      // Don't allow navigating back to results if decision was made
      if (previousScreen === 'results' && decisionMade) {
        return;
      }
      
      setScreenHistory(newHistory);
      setCurrentScreen(previousScreen);
    }
  };

  const goToHome = () => {
    setCurrentScreen('home');
    setScreenHistory(['login', 'home']);
    setDecisionMade(false);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigateTo('home');
  };

  const handleStartScreening = () => {
    setDecisionMade(false);
    navigateTo('uploadJob');
  };

  const handleJobDescriptionContinue = (description: string) => {
    setJobDescription(description);
    navigateTo('uploadResume');
  };

  const handleAnalyzeResume = (resume: string) => {
    setResumeText(resume);
    navigateTo('processing');
  };

  const handleProcessingComplete = () => {
    navigateTo('results');
  };

  const handleDraftEmail = () => {
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      score: 82,
      status: 'selected'
    };
    setCandidates([newCandidate, ...candidates]);
    setDecisionMade(true);
    setModalType('interview');
    setModalOpen(true);
  };

  const handleReject = () => {
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      score: 82,
      status: 'rejected'
    };
    setCandidates([newCandidate, ...candidates]);
    setDecisionMade(true);
    setModalType('reject');
    setModalOpen(true);
  };

  const handleGoToDashboard = () => {
    setModalOpen(false);
    setCurrentScreen('dashboard');
    setScreenHistory(['login', 'home', 'dashboard']);
  };

  const handleReturnToHome = () => {
    setModalOpen(false);
    goToHome();
  };

  if (!isAuthenticated && currentScreen === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <>
      {currentScreen === 'home' && (
        <HomeScreen 
          onStartScreening={handleStartScreening}
          onGoToDashboard={() => navigateTo('dashboard')}
          onHomeClick={goToHome}
        />
      )}

      {currentScreen === 'uploadJob' && (
        <UploadJobDescription
          onContinue={handleJobDescriptionContinue}
          onBack={goBack}
          onHomeClick={goToHome}
        />
      )}

      {currentScreen === 'uploadResume' && (
        <UploadResume
          onAnalyze={handleAnalyzeResume}
          onBack={goBack}
          onHomeClick={goToHome}
        />
      )}

      {currentScreen === 'processing' && (
        <ProcessingScreen
          onComplete={handleProcessingComplete}
          onHomeClick={goToHome}
        />
      )}

      {currentScreen === 'results' && (
        <ResultsScreen
          onDraftEmail={handleDraftEmail}
          onReject={handleReject}
          onBack={goBack}
          onHomeClick={goToHome}
          decisionMade={decisionMade}
        />
      )}

      {currentScreen === 'dashboard' && (
        <Dashboard
          onHomeClick={goToHome}
          candidates={candidates}
        />
      )}

      <ConfirmationModal
        isOpen={modalOpen}
        type={modalType}
        onGoToDashboard={handleGoToDashboard}
        onReturnToHome={handleReturnToHome}
      />
    </>
  );
}