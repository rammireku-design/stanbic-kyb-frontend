import React, { useState } from 'react';
import { Shield, Key, BellRing, Database, Lock } from 'lucide-react';

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('api');

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)', marginBottom: '8px' }}>System Settings</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Manage API keys, webhooks, and compliance thresholds.</p>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        {/* Settings Sidebar */}
        <div style={{ width: '240px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            onClick={() => setActiveTab('api')}
            style={{ 
              padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', 
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', textAlign: 'left',
              backgroundColor: activeTab === 'api' ? 'var(--bg-elevated)' : 'transparent',
              color: activeTab === 'api' ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}>
            <Key size={18} /> API & Webhooks
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            style={{ 
              padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', 
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', textAlign: 'left',
              backgroundColor: activeTab === 'security' ? 'var(--bg-elevated)' : 'transparent',
              color: activeTab === 'security' ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}>
            <Shield size={18} /> Security Rules
          </button>
          <button 
             onClick={() => setActiveTab('notifications')}
            style={{ 
              padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', 
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', textAlign: 'left',
              backgroundColor: activeTab === 'notifications' ? 'var(--bg-elevated)' : 'transparent',
              color: activeTab === 'notifications' ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}>
            <BellRing size={18} /> Notifications
          </button>
        </div>

        {/* Settings Content */}
        <div style={{ flex: 1, backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '24px' }}>
          {activeTab === 'api' && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '20px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Key size={20}/> API Keys</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Keys to access the risk evaluation engine programmatically.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-base)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Production Key</span>
                    <span style={{ fontSize: '0.8rem', color: '#10B981', backgroundColor: '#D1FAE5', padding: '2px 8px', borderRadius: '4px' }}>Active</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="password" value="sk_live_1234567890abcdef" readOnly style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-panel)', color: 'var(--text-secondary)' }} />
                    <button style={{ padding: '10px 16px', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Copy</button>
                  </div>
                </div>

                <div style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-base)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Sandbox Key</span>
                    <span style={{ fontSize: '0.8rem', color: '#F59E0B', backgroundColor: '#FEF3C7', padding: '2px 8px', borderRadius: '4px' }}>Testing</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="password" value="sk_test_1234567890abcdef" readOnly style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-panel)', color: 'var(--text-secondary)' }} />
                    <button style={{ padding: '10px 16px', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Copy</button>
                  </div>
                </div>
              </div>

              <button style={{ marginTop: '24px', padding: '10px 20px', backgroundColor: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Generate New Key</button>
            </div>
          )}

          {activeTab === 'security' && (
             <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '20px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Shield size={20}/> Security & Thresholds</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.95rem', marginBottom: '4px' }}>Auto-Reject High Risk</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automatically flag and reject applications scoring over 75.</div>
                  </div>
                  <div style={{ width: '44px', height: '24px', backgroundColor: '#10B981', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                    <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.95rem', marginBottom: '4px' }}>Enforce 2FA for Analysts</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Require multi-factor authentication for manual approvals.</div>
                  </div>
                  <div style={{ width: '44px', height: '24px', backgroundColor: '#10B981', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                    <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
             <div>
               <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '20px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><BellRing size={20}/> Alert Preferences</h3>
               <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Configure email and webhook alert routing.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
