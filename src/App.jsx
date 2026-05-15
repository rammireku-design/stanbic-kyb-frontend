import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ScannerView from './components/ScannerView';
import ResultProfileView from './components/ResultProfileView';
import DashboardView from './components/DashboardView';
import RiskAnalysisView from './components/RiskAnalysisView';
import SettingsView from './components/SettingsView';
import SupportView from './components/SupportView';
import './index.css';

function App() {
  const [activeView, setActiveView] = useState('scanner');
  const [extractedResult, setExtractedResult] = useState(null);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-base)', position: 'relative', overflowY: 'auto' }}>
        <TopBar activeView={activeView} />
        
        <main style={{ flex: 1 }}>
          {activeView === 'scanner' && (
            <ScannerView setExtractedResult={setExtractedResult} setActiveView={setActiveView} />
          )}
          
          {activeView === 'result' && extractedResult && (
            <div style={{ padding: '2rem 3rem' }}>
              <ResultProfileView data={extractedResult} />
            </div>
          )}

          {activeView === 'result' && !extractedResult && (
            <div className="glass-panel" style={{ margin: '4rem auto', maxWidth: '600px', padding: '4rem', textAlign: 'center' }}>
              <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>No Business Profile Loaded.</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Please process a document from Case Management.</p>
              <button 
                onClick={() => setActiveView('scanner')}
                style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>
                Go to Upload
              </button>
            </div>
          )}

          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'risk' && <RiskAnalysisView />}
          {activeView === 'settings' && <SettingsView />}
          {activeView === 'support' && <SupportView />}
        </main>
      </div>
    </div>
  );
}

export default App;
