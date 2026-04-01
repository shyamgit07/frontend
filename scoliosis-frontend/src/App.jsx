import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SurveyWizard from './components/SurveyWizard';
import UploadChoice from './components/UploadChoice';

function App() {
  const [currentView, setCurrentView] = useState('survey'); // 'survey' or 'upload'

  return (
    <div className="min-h-screen bg-white font-sans">
      <header className="bg-medical-blue text-white p-4">
        <h1 className="text-2xl font-medium">AI Scoliosis Detection</h1>
      </header>
      <main className="container mx-auto p-4">
        {currentView === 'survey' && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
          >
            <SurveyWizard onComplete={() => setCurrentView('upload')} />
          </motion.div>
        )}
        {currentView === 'upload' && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <UploadChoice />
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default App;