import React from 'react';
import { Search, Bell, History } from 'lucide-react';

const TopBar = () => {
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
      <div style={{ 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center',
        backgroundColor: 'var(--bg-base)',
        borderRadius: '6px',
        border: '1px solid var(--border-color)',
        padding: '8px 16px',
        width: '400px'
      }}>
        <Search size={16} color="var(--text-muted)" style={{ marginRight: '10px' }} />
        <input 
          type="text" 
          placeholder="Search companies, IDs..." 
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Bell size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        <History size={20} color="var(--text-secondary)" style={{ cursor: 'pointer' }} />
        
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 8px' }}></div>

        {/* User Profile avatar */}
        <div style={{ 
          width: '36px', height: '36px', borderRadius: '50%', 
          backgroundColor: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer'
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
