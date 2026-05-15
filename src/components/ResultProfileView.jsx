import React from 'react';
import { CheckCircle, ShieldAlert, Download, RefreshCcw, FileText, Check, AlertTriangle, Users } from 'lucide-react';

const ResultProfileView = ({ data }) => {
  if (!data) return null;
  const { extractedData, riskAnalysis, ubos } = data;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Top Header Block */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ 
              backgroundColor: 'var(--status-success-bg)', color: 'var(--status-success)', 
              padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              <CheckCircle size={14} /> VERIFIED
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Last updated: {new Date().toLocaleTimeString()}
            </span>
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 4px 0' }}>{extractedData.companyName}</h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>
            {extractedData.industry} • {extractedData.location}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          {/* Risk Score Circle */}
          <div className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', letterSpacing: '0.5px' }}>RISK SCORE</div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{riskAnalysis.score} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '400'}}> / 100</span></div>
            </div>
            {/* Simple CSS Circle representing the score */}
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--border-color)', borderTopColor: 'var(--accent-primary)', transform: 'rotate(45deg)' }}></div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button style={{ padding: '8px 16px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <Download size={16} /> Report
            </button>
            <button style={{ padding: '8px 16px', background: 'var(--accent-primary)', border: 'none', color: 'white', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <RefreshCcw size={16} /> Update
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Left Column: Company Info */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}><FileText size={20} /> Company Information</h3>
            <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', cursor: 'pointer' }}>View Source</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Registration Number (CRN)</div>
              <div style={{ fontWeight: '500' }}>{extractedData.regNumber}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Tax ID / VAT</div>
              <div style={{ fontWeight: '500' }}>{extractedData.taxId}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Date of Incorporation</div>
              <div style={{ fontWeight: '500' }}>{extractedData.dateOfIssue}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Legal Entity Type</div>
              <div style={{ fontWeight: '500' }}>{extractedData.legalType}</div>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Registered Address</div>
              <div style={{ fontWeight: '500' }}>{extractedData.registeredAddress}</div>
            </div>
          </div>
        </div>

        {/* Right Column: Screening */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}><ShieldAlert size={20} /> Screening Results</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { title: 'Sanctions', desc: riskAnalysis.screening.sanctions.detail, status: riskAnalysis.screening.sanctions.status },
              { title: 'AML Watchlist', desc: riskAnalysis.screening.aml.detail, status: riskAnalysis.screening.aml.status },
              { title: 'PEP Screening', desc: riskAnalysis.screening.pep.subtitle, status: riskAnalysis.screening.pep.status }
            ].map((item, i) => (
               <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: 'var(--bg-base)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                 <div>
                   <div style={{ fontWeight: '600' }}>{item.title}</div>
                   <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                 </div>
                 <div style={{ 
                   backgroundColor: item.status === 'CLEAR' ? 'var(--status-success-bg)' : 'var(--bg-elevated)', 
                   color: item.status === 'CLEAR' ? 'var(--status-success)' : 'var(--text-secondary)', 
                   padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' 
                 }}>
                   {item.status}
                 </div>
               </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Row: UBOs */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}><Users size={20} /> Ultimate Beneficial Owners (UBOs)</h3>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Declared: <strong>100%</strong></span>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 0' }}>Name & Role</th>
              <th>Nationality</th>
              <th>Ownership</th>
              <th style={{ textAlign: 'right' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {ubos.map((ubo, i) => (
              <tr key={i} style={{ borderBottom: i !== ubos.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                <td style={{ padding: '16px 0' }}>
                  <div style={{ fontWeight: '600' }}>{ubo.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{ubo.role}</div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{ubo.nationality}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontWeight: '500' }}>{ubo.ownership.toFixed(1)}%</span>
                    <div style={{ width: '60px', height: '6px', backgroundColor: 'var(--bg-base)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${ubo.ownership}%`, height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
                    </div>
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span style={{ 
                    color: ubo.status === 'Verified' ? 'var(--status-success)' : 'var(--text-secondary)',
                    backgroundColor: ubo.status === 'Verified' ? 'var(--status-success-bg)' : 'var(--bg-elevated)',
                    padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '500', display: 'inline-flex', alignItems: 'center', gap: '4px'
                  }}>
                    {ubo.status === 'Verified' ? <Check size={14}/> : <AlertTriangle size={14}/>} {ubo.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ResultProfileView;
