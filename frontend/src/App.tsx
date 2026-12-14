// frontend/src/App.tsx
import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteBackground } from './components/SiteBackground';
import { RaffleClosedNotice } from './components/RaffleClosedNotice';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <div className="min-h-screen relative overflow-hidden">
        {/* Photographic background preserved cleanly underneath */}
        <SiteBackground />
        <RaffleClosedNotice />
      </div>
    </ErrorBoundary>
  );
};

export default App;
