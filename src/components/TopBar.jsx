import React, { useState } from 'react';
import { Search, Bell, History, User, LogOut, Settings } from 'lucide-react';

const TopBar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleDropdown = (name) => {
    if (activeDropdown === name) setActiveDropdown(null);
    else setActiveDropdown(name);
  };

  return (
    <header style={{ 
      backgroundColor: 'var(--bg-panel)',
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 32px', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      
      {/* Search Bar matching Stitch */}
      <div style={{ position: 'relative' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center',
          backgroundColor: 'var(--bg-base)',
          borderRadius: '6px',
          border: `1px solid ${activeDropdown === 'search' ? 'var(--accent-secondary)' : 'var(--border-color)'}`,
          padding: '8px 16px',
          width: '400px'
        }}>
          <Search size={16} color="var(--text-muted)" style={{ marginRight: '10px' }} />
          <input 
            type="text" 
            placeholder="Search companies, IDs..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setActiveDropdown('search')}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-primary)', 
              outline: 'none',
              width: '100%',
              fontSize: '0.9rem'
            }} 
          />
        </div>
        
        {activeDropdown === 'search' && searchQuery.length > 0 && (
          <div style={{ position: 'absolute', top: '45px', left: 0, width: '100%', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '8px', zIndex: 100 }}>
            <div style={{ padding: '8px 12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Searching for "{searchQuery}"</div>
            <div style={{ padding: '10px 12px', cursor: 'pointer', borderRadius: '4px', backgroundColor: 'var(--bg-base)' }}>
               <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>Global Tech Solutions Ltd</div>
               <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ID: REQ-892 • Low Risk</div>
            </div>
            <div style={{ padding: '10px 12px', cursor: 'pointer', borderRadius: '4px', marginTop: '4px' }}>
               <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>Acme Holdings Inc</div>
               <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ID: REQ-891 • High Risk</div>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <Bell size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} onClick={() => toggleDropdown('bell')} />
          <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%' }}></div>
          {activeDropdown === 'bell' && (
            <div style={{ position: 'absolute', top: '35px', right: '-10px', width: '300px', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '16px', zIndex: 100 }}>
              <h4 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Notifications</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '0.85rem' }}>
                  <span style={{ color: '#EF4444', fontWeight: '600' }}>High Risk Alert</span>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)' }}>Acme Holdings flagged for holding company structure.</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>15 mins ago</span>
                </div>
                <div style={{ height: '1px', backgroundColor: 'var(--border-color)' }}></div>
                <div style={{ fontSize: '0.85rem' }}>
                  <span style={{ color: '#10B981', fontWeight: '600' }}>System Update</span>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)' }}>OFAC lists successfully synced.</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 hours ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* History */}
        <div style={{ position: 'relative' }}>
          <History size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} onClick={() => toggleDropdown('history')} />
          {activeDropdown === 'history' && (
            <div style={{ position: 'absolute', top: '35px', right: '-10px', width: '250px', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '16px', zIndex: 100 }}>
              <h4 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Recent Views</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', cursor: 'pointer' }}>Nexus Logistics Ltd</li>
                <li style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', cursor: 'pointer' }}>Stark Industries</li>
                <li style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', cursor: 'pointer' }}>Wayne Enterprises</li>
              </ul>
            </div>
          )}
        </div>
        
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 8px' }}></div>

        {/* User Profile avatar */}
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => toggleDropdown('profile')}
            style={{ 
              width: '36px', height: '36px', borderRadius: '50%', 
              backgroundColor: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer'
            }}>
              <User size={20} color="var(--text-secondary)" />
          </div>
          {activeDropdown === 'profile' && (
            <div style={{ position: 'absolute', top: '45px', right: 0, width: '200px', backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '8px', zIndex: 100 }}>
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '4px' }}>
                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Admin User</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>admin@banktrust.com</div>
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '8px 12px', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <Settings size={16} /> Account Settings
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '8px 12px', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '0.9rem', color: '#EF4444' }}>
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
      
      {/* Click outside overlay handler */}
      {activeDropdown && (
        <div 
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 40 }}
          onClick={() => setActiveDropdown(null)}
        />
      )}
    </header>
  );
};

export default TopBar;
