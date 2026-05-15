import React from 'react';
import { LayoutDashboard, FolderKanban, Building2, BarChart2, Settings, HelpCircle, Building } from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
  const topMenuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'scanner', label: 'Case Management', icon: FolderKanban },
    { id: 'result', label: 'Business Profiles', icon: Building2 },
    { id: 'risk', label: 'Risk Analysis', icon: BarChart2 },
  ];

  return (
    <div style={{
      width: '260px',
      borderRight: '1px solid var(--border-color)',
      padding: '0',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--bg-panel)',
      height: '100vh'
    }}>
      {/* Brand Header */}
      <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '4px', 
            background: 'var(--accent-primary)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Building size={18} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.05rem', fontWeight: '700', margin: 0, color: 'var(--accent-primary)' }}>BankTrust KYB</h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0 }}>Corporate Intelligence</p>
          </div>
        </div>
        
        {/* New Verification Button */}
        <button 
          onClick={() => setActiveView('scanner')}
          style={{
            marginTop: '20px', width: '100%', padding: '10px',
            backgroundColor: 'var(--accent-primary)', color: 'white',
            border: 'none', borderRadius: '6px', fontWeight: '500',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
        >
          <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>+</span> New Verification
        </button>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '0 12px', flex: 1 }}>
        {topMenuItems.map((item) => {
          const isActive = activeView === item.id || (activeView === 'result' && item.id === 'result');
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 12px', borderRadius: '6px', border: 'none',
                backgroundColor: isActive ? 'var(--bg-elevated)' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                cursor: 'pointer', textAlign: 'left',
                borderLeft: isActive ? '3px solid var(--accent-secondary)' : '3px solid transparent',
                fontWeight: isActive ? '600' : '500',
                fontSize: '0.9rem'
              }}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer Settings */}
      <div style={{ display: 'flex', flexDirection: 'column', padding: '16px 12px', borderTop: '1px solid var(--border-color)' }}>
        <button 
          onClick={() => setActiveView('settings')}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '10px 12px', borderRadius: '6px', border: 'none',
            backgroundColor: activeView === 'settings' ? 'var(--bg-elevated)' : 'transparent', 
            color: activeView === 'settings' ? 'var(--accent-primary)' : 'var(--text-secondary)', 
            fontWeight: activeView === 'settings' ? '600' : '500',
            cursor: 'pointer', textAlign: 'left', fontSize: '0.9rem'
        }}>
          <Settings size={18} />
          Settings
        </button>
        <button 
          onClick={() => setActiveView('support')}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '10px 12px', borderRadius: '6px', border: 'none',
            backgroundColor: activeView === 'support' ? 'var(--bg-elevated)' : 'transparent', 
            color: activeView === 'support' ? 'var(--accent-primary)' : 'var(--text-secondary)', 
            fontWeight: activeView === 'support' ? '600' : '500',
            cursor: 'pointer', textAlign: 'left', fontSize: '0.9rem'
        }}>
          <HelpCircle size={18} />
          Support
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
