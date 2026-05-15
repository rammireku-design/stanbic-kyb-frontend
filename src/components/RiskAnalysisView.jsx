import React from 'react';
import { AlertTriangle, ShieldCheck, Activity, Map, Globe, Database } from 'lucide-react';

const RiskAnalysisView = () => {
  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)', marginBottom: '8px' }}>Global Risk Analysis</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Macro-level view of compliance threats and screening metrics.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        
        {/* Risk Distribution */}
        <div style={{ padding: '24px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Activity size={20} color="var(--accent-secondary)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>Risk Score Distribution</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500' }}>
                <span>Low Risk (0-24)</span>
                <span>82%</span>
              </div>
              <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-base)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '82%', backgroundColor: '#10B981' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500' }}>
                <span>Medium Risk (25-49)</span>
                <span>12%</span>
              </div>
              <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-base)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '12%', backgroundColor: '#F59E0B' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500' }}>
                <span style={{ color: '#EF4444' }}>High Risk (50+)</span>
                <span style={{ color: '#EF4444' }}>6%</span>
              </div>
              <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-base)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '6%', backgroundColor: '#EF4444' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Sanctions Maps */}
        <div style={{ padding: '24px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Globe size={20} color="var(--accent-secondary)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>Active Screening Databases</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['OFAC Consolidated Sanctions', 'UN Security Council Resolutions', 'EU Financial Sanctions', 'HM Treasury Consolidated', 'Interpol Red Notices'].map((db, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-base)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Database size={16} color="var(--text-secondary)" />
                  <span style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-primary)' }}>{db}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }}></div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Live Sync</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default RiskAnalysisView;
