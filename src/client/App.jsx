import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard.jsx';
import OnboardingWizard from './components/OnboardingWizard.jsx';
import OffboardingWizard from './components/OffboardingWizard.jsx';
import RequestManagement from './components/RequestManagement.jsx';
import Navigation from './components/Navigation.jsx';
import Header from './components/Header.jsx';
import './global.css';
import './App.css';

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'onboarding':
        return <OnboardingWizard />;
      case 'offboarding':
        return <OffboardingWizard />;
      case 'requests':
        return <RequestManagement />;
      default:
        return <Dashboard />;
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>
        <h2 className="loading-text text-gradient">Initializing Employee Lifecycle Platform</h2>
        <p className="loading-subtitle">Premium Experience Loading...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      <div className="app-layout">
        <Navigation activeView={activeView} onViewChange={setActiveView} />
        <main className="main-content">
          <div className="content-container">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;