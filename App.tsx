import React, { useState, useCallback } from 'react';
import { Page } from './types';
import HomePage from './components/HomePage';
import ScriptPage, { ScriptData } from './components/ScriptPage';
import GeneratingPage from './components/GeneratingPage';
import PreviewPage from './components/PreviewPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [script, setScript] = useState<ScriptData[] | null>(null);

  const handleGenerate = useCallback((prompt: string) => {
    setUserPrompt(prompt);
    setCurrentPage(Page.Script);
  }, []);

  const handleScriptConfirm = useCallback((generatedScript: ScriptData[]) => {
    setScript(generatedScript);
    setCurrentPage(Page.Generating);
  }, []);

  const handleGenerationComplete = useCallback(() => {
    setCurrentPage(Page.Preview);
  }, []);

  const handleBackToHome = useCallback(() => {
    setUserPrompt('');
    setScript(null);
    setCurrentPage(Page.Home);
  }, []);


  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage onGenerate={handleGenerate} />;
      case Page.Script:
        return (
          <ScriptPage
            prompt={userPrompt}
            onConfirm={handleScriptConfirm}
            onBack={handleBackToHome}
          />
        );
      case Page.Generating:
        return (
          <GeneratingPage
            prompt={userPrompt}
            onComplete={handleGenerationComplete}
          />
        );
      case Page.Preview:
        return <PreviewPage onTryAgain={handleBackToHome} prompt={userPrompt}/>;
      default:
        return <HomePage onGenerate={handleGenerate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4 bg-gradient-to-b from-gray-900 to-blue-900/30">
      <div className="w-full max-w-4xl mx-auto">
        {renderPage()}
      </div>
    </div>
  );
};

export default App;
